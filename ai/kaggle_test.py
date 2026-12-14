"""
kaggle_test.py - Kaggle GPU Test Script for AI Fashion Designer
===============================================================
A quick verification script to run in a free Kaggle GPU notebook (T4 / P100).
Verifies GPU acceleration, downloads pretrained Stable Diffusion 1.5 weights,
generates an actual fashion design, and validates the output PNG image.
"""

import os
import sys
import time
from pathlib import Path

# Add current directory to path so inference module can be imported
sys.path.append(str(Path(__file__).parent))

try:
    import torch
    print(f"[✓] PyTorch version: {torch.__version__}")
    print(f"[✓] CUDA Available: {torch.cuda.is_available()}")
    if torch.cuda.is_available():
        print(f"[✓] GPU Device: {torch.cuda.get_device_name(0)}")
        print(f"[✓] VRAM Available: {torch.cuda.get_device_properties(0).total_memory / (1024**3):.2f} GB")
    else:
        print("[!] Warning: CUDA is not available! Running on CPU will be significantly slower.")
except ImportError:
    print("[!] PyTorch not found. Please install requirements: pip install -r requirements.txt")
    sys.exit(1)

from inference import FashionDiffusionGenerator

def run_test():
    print("\n" + "=" * 60)
    print(" Running Stable Diffusion 1.5 Fashion Test on Kaggle GPU")
    print("=" * 60 + "\n")

    # Sample fashion prompt matching our project atelier categories
    test_prompt = (
        "High-fashion editorial runway photography of a bespoke Royal Emerald Green "
        "raw silk evening gown with intricate golden zardozi embroidery and flowing cape, "
        "dramatic catwalk lighting, shot on 85mm portrait lens, 8k resolution, photorealistic."
    )

    output_file = Path("kaggle_fashion_test.png")

    # 1. Initialize Generator (loads weights once)
    start_load = time.time()
    generator = FashionDiffusionGenerator(device="cuda" if torch.cuda.is_available() else "cpu")
    print(f"[✓] Pipeline load time: {time.time() - start_load:.2f} seconds")

    # 2. Run Inference
    start_gen = time.time()
    image = generator.generate(
        prompt=test_prompt,
        output_path=output_file,
        num_inference_steps=30,
        guidance_scale=7.5,
        width=512,
        height=512,
        seed=42,  # Fixed seed for verifiable reproducibility
    )
    gen_time = time.time() - start_gen

    # 3. Validation
    if output_file.exists() and output_file.stat().st_size > 0:
        file_size_kb = output_file.stat().st_size / 1024
        print("\n" + "=" * 60)
        print(" [✓] REAL TEXT-TO-IMAGE GENERATION TEST PASSED!")
        print(f"     - Output image: {output_file.resolve()}")
        print(f"     - File size:    {file_size_kb:.2f} KB")
        print(f"     - Inference:    {gen_time:.2f} seconds")
        print("=" * 60)

        # Attempt to display inside Kaggle Notebook
        try:
            from IPython.display import Image as IPImage, display
            print("\nDisplaying generated image in notebook:")
            display(IPImage(filename=str(output_file)))
        except ImportError:
            pass
    else:
        print(f"[!] Test failed: Output file {output_file} was not generated or is empty.")
        sys.exit(1)

if __name__ == "__main__":
    run_test()
