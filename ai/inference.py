"""
inference.py - Stable Diffusion 1.5 Fashion Inference Engine
=============================================================
A standalone Generative AI inference module that loads real pretrained
Stable Diffusion 1.5 model weights via Hugging Face Diffusers to generate
high-resolution fashion designs from text prompts.

Optimized for free Kaggle GPUs (NVIDIA T4 / P100) using float16 precision
and attention slicing to operate smoothly within available GPU memory.
"""

import os
import sys
import argparse
from pathlib import Path
from typing import Optional, Union

import torch
from diffusers import StableDiffusionPipeline
from PIL import Image

# Default fashion negative prompt to filter out artifacts and low-quality results
DEFAULT_NEGATIVE_PROMPT = (
    "bad anatomy, deformed, distorted, blurry, poor quality, low resolution, "
    "bad hands, missing fingers, extra limbs, disfigured, watermark, signature, text, cropped"
)

# Public open-source Hugging Face repository for Stable Diffusion 1.5
DEFAULT_MODEL_ID = "stable-diffusion-v1-5/stable-diffusion-v1-5"


class FashionDiffusionGenerator:
    """
    Manages loading and running the pretrained Stable Diffusion 1.5 pipeline.
    Loads model weights once into GPU/CPU memory to allow rapid consecutive inferences.
    """

    def __init__(
        self,
        model_id: str = DEFAULT_MODEL_ID,
        device: Optional[str] = None,
        use_float16: bool = True,
    ):
        """
        Initialize and load the diffusion pipeline.

        Args:
            model_id: Hugging Face repo ID or local checkpoint path.
            device: Target device ("cuda" or "cpu"). If None, auto-detected.
            use_float16: If True, uses torch.float16 for ~50% VRAM savings on GPUs.
        """
        self.model_id = model_id

        # Auto-detect compute device
        if device is None:
            self.device = "cuda" if torch.cuda.is_available() else "cpu"
        else:
            self.device = device.lower()

        # Float16 is only recommended and supported on CUDA devices
        if self.device == "cuda" and use_float16:
            self.dtype = torch.float16
        else:
            self.dtype = torch.float32

        print(f"[*] Initializing FashionDiffusionGenerator on device: '{self.device}' (dtype: {self.dtype})")
        self.pipeline = self._load_pipeline()

    def _load_pipeline(self) -> StableDiffusionPipeline:
        """Loads model weights from Hugging Face Diffusers."""
        try:
            print(f"[*] Loading pretrained Stable Diffusion 1.5 weights from '{self.model_id}'...")

            load_kwargs = {
                "torch_dtype": self.dtype,
                "safety_checker": None,  # Optional: can be disabled for memory and fashion sketches
            }

            # Use torch_dtype / dtype cleanly
            pipe = StableDiffusionPipeline.from_pretrained(
                self.model_id,
                torch_dtype=self.dtype,
            )

            pipe = pipe.to(self.device)

            # Enable memory optimization features for constrained GPU environments
            if self.device == "cuda":
                pipe.enable_attention_slicing()
                print("[*] Attention slicing enabled for GPU memory optimization.")

            print("[✓] Stable Diffusion 1.5 model successfully loaded into memory.")
            return pipe

        except Exception as e:
            error_msg = f"Failed to load Stable Diffusion model from '{self.model_id}': {str(e)}"
            print(f"[!] ERROR: {error_msg}", file=sys.stderr)
            raise RuntimeError(error_msg) from e

    def generate(
        self,
        prompt: str,
        negative_prompt: Optional[str] = DEFAULT_NEGATIVE_PROMPT,
        output_path: Optional[Union[str, Path]] = None,
        num_inference_steps: int = 30,
        guidance_scale: float = 7.5,
        width: int = 512,
        height: int = 512,
        seed: Optional[int] = None,
    ) -> Image.Image:
        """
        Generates an image from a fashion prompt using diffusion inference.

        Args:
            prompt: Text description of the fashion garment/look.
            negative_prompt: Elements to avoid in the generation.
            output_path: Path to save the resulting PNG image.
            num_inference_steps: Denoising steps (typically 20-50).
            guidance_scale: Classifier-Free Guidance (CFG) scale (typically 6.0-9.0).
            width: Image width in pixels (must be divisible by 8).
            height: Image height in pixels (must be divisible by 8).
            seed: Integer random seed for reproducible results.

        Returns:
            PIL Image object of the generated design.
        """
        # 1. Validation
        if not prompt or not prompt.strip():
            raise ValueError("Prompt cannot be empty. Please provide a fashion description.")

        if width % 8 != 0 or height % 8 != 0:
            raise ValueError(f"Image dimensions ({width}x{height}) must be multiples of 8.")

        if width < 128 or height < 128 or width > 1024 or height > 1024:
            raise ValueError(f"Dimensions ({width}x{height}) out of recommended range [128, 1024].")

        if num_inference_steps < 1 or num_inference_steps > 150:
            raise ValueError(f"Inference steps ({num_inference_steps}) must be between 1 and 150.")

        # 2. Generator / Reproducibility Seed
        generator = None
        if seed is not None:
            generator = torch.Generator(device=self.device).manual_seed(int(seed))
            print(f"[*] Generation seed set to: {seed}")

        print(f"[*] Running diffusion inference...")
        print(f"    - Prompt: \"{prompt}\"")
        print(f"    - Steps: {num_inference_steps} | Guidance: {guidance_scale} | Size: {width}x{height}")

        # 3. Model Inference
        try:
            with torch.inference_mode():
                result = self.pipeline(
                    prompt=prompt.strip(),
                    negative_prompt=negative_prompt,
                    num_inference_steps=num_inference_steps,
                    guidance_scale=guidance_scale,
                    width=width,
                    height=height,
                    generator=generator,
                )

            image = result.images[0]

            # 4. Save Image if requested
            if output_path is not None:
                out_path = Path(output_path)
                if out_path.suffix.lower() != ".png":
                    raise ValueError(f"output_path must end with '.png', got: {out_path.suffix}")

                out_path.parent.mkdir(parents=True, exist_ok=True)
                image.save(out_path, format="PNG")
                print(f"[✓] Generated fashion design successfully saved to: {out_path.resolve()}")

            return image

        except torch.cuda.OutOfMemoryError as oom:
            error_msg = (
                "CUDA Out of Memory! Reduce width/height to 512x512, "
                "or enable attention slicing on the pipeline."
            )
            print(f"[!] ERROR: {error_msg}", file=sys.stderr)
            torch.cuda.empty_cache()
            raise RuntimeError(error_msg) from oom

        except Exception as e:
            error_msg = f"Inference execution failed: {str(e)}"
            print(f"[!] ERROR: {error_msg}", file=sys.stderr)
            raise RuntimeError(error_msg) from e


def generate_fashion_image(
    prompt: str,
    output_path: Union[str, Path] = "output.png",
    steps: int = 30,
    guidance: float = 7.5,
    width: int = 512,
    height: int = 512,
    seed: Optional[int] = None,
    device: Optional[str] = None,
) -> Image.Image:
    """
    Convenience wrapper for one-off CLI or programmatic generation calls.
    """
    generator = FashionDiffusionGenerator(device=device)
    return generator.generate(
        prompt=prompt,
        output_path=output_path,
        num_inference_steps=steps,
        guidance_scale=guidance,
        width=width,
        height=height,
        seed=seed,
    )


def parse_cli_args() -> argparse.Namespace:
    """Configures command-line argument parser."""
    parser = argparse.ArgumentParser(
        description="Stable Diffusion 1.5 - AI Fashion Designer Inference Engine"
    )
    parser.add_argument(
        "prompt",
        type=str,
        nargs="?",
        default="A royal crimson red silk bridal lehenga with intricate golden zardozi embroidery, fashion runway model, professional editorial studio lighting, 8k resolution, photorealistic",
        help="Text description of the fashion garment",
    )
    parser.add_argument(
        "--out",
        type=str,
        default="fashion_design.png",
        help="Output PNG image path (default: fashion_design.png)",
    )
    parser.add_argument(
        "--steps",
        type=int,
        default=30,
        help="Number of denoising inference steps (default: 30)",
    )
    parser.add_argument(
        "--guidance",
        type=float,
        default=7.5,
        help="Classifier-Free Guidance (CFG) scale (default: 7.5)",
    )
    parser.add_argument(
        "--width",
        type=int,
        default=512,
        help="Image width in pixels, multiple of 8 (default: 512)",
    )
    parser.add_argument(
        "--height",
        type=int,
        default=512,
        help="Image height in pixels, multiple of 8 (default: 512)",
    )
    parser.add_argument(
        "--seed",
        type=int,
        default=None,
        help="Random seed for deterministic generation",
    )
    parser.add_argument(
        "--device",
        type=str,
        default=None,
        choices=["cuda", "cpu"],
        help="Execution device: 'cuda' or 'cpu' (default: auto-detected)",
    )
    return parser.parse_args()


if __name__ == "__main__":
    args = parse_cli_args()

    print("=" * 70)
    print(" AI Fashion Designer - Stable Diffusion 1.5 Pretrained Inference")
    print("=" * 70)

    try:
        generate_fashion_image(
            prompt=args.prompt,
            output_path=args.out,
            steps=args.steps,
            guidance=args.guidance,
            width=args.width,
            height=args.height,
            seed=args.seed,
            device=args.device,
        )
        print("=" * 70)
        print("Done!")
    except Exception as exc:
        print(f"[!] Execution failed: {exc}", file=sys.stderr)
        sys.exit(1)
