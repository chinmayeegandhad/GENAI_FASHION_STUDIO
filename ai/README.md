# AI Fashion Designer - Stable Diffusion 1.5 Inference Module

This directory contains the standalone Python Generative AI module using real, open-source **Stable Diffusion 1.5** weights (`stable-diffusion-v1-5/stable-diffusion-v1-5`) and **Hugging Face Diffusers**.

It operates completely free without any commercial APIs, API keys, or subscriptions, and is optimized for free **Kaggle GPU** environments (NVIDIA T4 / P100).

---

## Files

- **`colab_server.py`**: Full cloud inference server for Google Colab or Kaggle.
  - Hosts `POST /api/generate` and `GET /api/health`.
  - Automatically launches a free Cloudflare Tunnel and gives a public `https://....trycloudflare.com` URL.
  - Zero accounts, zero tokens, zero API keys required.
- **`inference.py`**: Core modular inference engine.
  - Loads pretrained Stable Diffusion 1.5 pipeline.
  - Uses `torch.float16` and attention slicing for low VRAM consumption (~3.5 GB).
  - Supports configurable prompt, negative prompt, inference steps, guidance scale, dimensions (width/height), and random seed.
  - Can be run as a CLI tool or imported as a Python class `FashionDiffusionGenerator`.
- **`requirements.txt`**: Minimal pinned dependencies (`diffusers`, `transformers`, `torch`, `accelerate`, `safetensors`, `scipy`, `Pillow`).
- **`kaggle_test.py`**: Kaggle GPU verification script that loads the pipeline, generates a real 512x512 fashion design, validates the output PNG, and displays it inside the notebook.

---

## Step-by-Step Instructions: Running on Free Kaggle GPU

### 1. Create a Kaggle Notebook
1. Go to [kaggle.com](https://www.kaggle.com) and log in.
2. Click **Create** -> **New Notebook**.

### 2. Enable Free GPU
1. In the notebook, look at the right-hand panel under **Notebook options**.
2. Click **Accelerator** and select **GPU T4 x2** (or **GPU P100**).
3. Ensure **Internet** is toggled to **ON** (needed to download the open-source model weights from Hugging Face).

### 3. Install Dependencies (Cell 1)
In the first notebook code cell, run:
```bash
!pip install --quiet diffusers transformers accelerate safetensors
```

### 4. Run the Fashion Generator (Cell 2)
You can directly run the following in a notebook code cell:

```python
import torch
from diffusers import StableDiffusionPipeline
from IPython.display import display

# 1. Load Pretrained Stable Diffusion 1.5 in float16
print("Loading Stable Diffusion 1.5 model weights...")
pipe = StableDiffusionPipeline.from_pretrained(
    "stable-diffusion-v1-5/stable-diffusion-v1-5",
    torch_dtype=torch.float16,
)
pipe = pipe.to("cuda")
pipe.enable_attention_slicing()
print("Model loaded successfully on GPU!")

# 2. Fashion Prompt
prompt = (
    "High-fashion editorial runway photography of a bespoke Royal Emerald Green "
    "raw silk evening gown with intricate golden zardozi embroidery and flowing cape, "
    "dramatic catwalk lighting, shot on 85mm portrait lens, 8k resolution, photorealistic"
)
negative_prompt = (
    "bad anatomy, deformed, distorted, blurry, poor quality, low resolution, "
    "bad hands, missing fingers, extra limbs, disfigured, watermark, text"
)

# 3. Generate Image
print("Generating fashion design...")
generator = torch.Generator(device="cuda").manual_seed(42)
image = pipe(
    prompt=prompt,
    negative_prompt=negative_prompt,
    num_inference_steps=30,
    guidance_scale=7.5,
    width=512,
    height=512,
    generator=generator,
).images[0]

# 4. Save and Display
output_filename = "emerald_gown.png"
image.save(output_filename)
print(f"Saved to {output_filename}")
display(image)
```

---

## Command Line Interface (CLI) Usage

If running locally or inside a terminal environment with a GPU:

```bash
# Default prompt
python inference.py

# Custom fashion prompt
python inference.py "royal red bridal lehenga with gold embroidery" --out bridal.png --steps 35 --width 512 --height 512 --seed 123
```
