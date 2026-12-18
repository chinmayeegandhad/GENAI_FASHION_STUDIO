"""
colab_server.py - Stable Diffusion 1.5 Cloud Inference Server
=============================================================
Runs on free Google Colab (GPU or CPU) or Kaggle.
Serves a lightweight API and automatically creates a free public URL
via Cloudflare Tunnel (cloudflared) with ZERO signups or API keys required.

Endpoints:
- POST /api/generate : Generates real fashion image from text prompt
- GET  /api/health   : Health check
"""

import os
import sys
import time
import base64
import io
import subprocess
import threading
from pathlib import Path

# 1. Install required packages if not already present
print("[*] Checking dependencies...")
required_packages = ["diffusers", "transformers", "accelerate", "flask", "flask-cors"]
for pkg in required_packages:
    try:
        __import__(pkg.replace("-", "_"))
    except ImportError:
        print(f"[*] Installing {pkg}...")
        subprocess.check_call([sys.executable, "-m", "pip", "install", "--quiet", pkg])

import torch
from flask import Flask, request, jsonify
from flask_cors import CORS
from diffusers import StableDiffusionPipeline, DPMSolverMultistepScheduler
from PIL import Image

app = Flask(__name__)
CORS(app)

# 2. Determine compute device
device = "cuda" if torch.cuda.is_available() else "cpu"
dtype = torch.float16 if device == "cuda" else torch.float32

print("\n" + "=" * 65)
print(f"[*] Initializing Stable Diffusion 1.5 on {device.upper()}")
if device == "cuda":
    print(f"[*] GPU Model: {torch.cuda.get_device_name(0)}")
    print(f"[*] GPU Memory: {torch.cuda.get_device_properties(0).total_memory / (1024**3):.2f} GB")
print("=" * 65 + "\n")

# 3. Load Pretrained Stable Diffusion 1.5
MODEL_ID = "stable-diffusion-v1-5/stable-diffusion-v1-5"
print(f"[*] Loading model weights from '{MODEL_ID}'...")
load_start = time.time()

pipe = StableDiffusionPipeline.from_pretrained(
    MODEL_ID,
    torch_dtype=dtype,
)

if device == "cuda":
    pipe = pipe.to("cuda")
    pipe.enable_attention_slicing()
else:
    # Use DPMSolver on CPU for fast 15-step generation
    pipe.scheduler = DPMSolverMultistepScheduler.from_config(pipe.scheduler.config)
    pipe = pipe.to("cpu")

print(f"[✓] Model loaded successfully in {time.time() - load_start:.1f}s!\n")

DEFAULT_NEGATIVE_PROMPT = (
    "bad anatomy, deformed, distorted, blurry, poor quality, low resolution, "
    "bad hands, missing fingers, extra limbs, disfigured, watermark, text"
)

# 4. API Routes
@app.route("/api/health", methods=["GET"])
def health():
    return jsonify({
        "status": "ok",
        "model": MODEL_ID,
        "device": device,
        "timestamp": time.time(),
    })

@app.route("/api/generate", methods=["POST"])
def generate():
    try:
        data = request.get_json(force=True) or {}
        prompt = data.get("prompt", "").strip()

        if not prompt:
            return jsonify({"success": False, "error": "Prompt cannot be empty"}), 400

        negative_prompt = data.get("negative_prompt", DEFAULT_NEGATIVE_PROMPT)
        steps = int(data.get("steps", 25 if device == "cuda" else 15))
        guidance = float(data.get("guidance", 7.5))
        width = int(data.get("width", 512))
        height = int(data.get("height", 512))
        seed = data.get("seed")

        print(f"\n[+] Incoming generation request:")
        print(f"    Prompt: {prompt[:100]}...")
        print(f"    Steps: {steps} | Guidance: {guidance} | Size: {width}x{height}")

        generator = None
        if seed is not None:
            generator = torch.Generator(device=device).manual_seed(int(seed))

        gen_start = time.time()
        with torch.inference_mode():
            result = pipe(
                prompt=prompt,
                negative_prompt=negative_prompt,
                num_inference_steps=steps,
                guidance_scale=guidance,
                width=width,
                height=height,
                generator=generator,
            )

        image = result.images[0]
        gen_time = time.time() - gen_start
        print(f"[✓] Image generated in {gen_time:.2f}s")

        # Convert PIL Image to Base64 data URL
        buffer = io.BytesIO()
        image.save(buffer, format="PNG")
        b64_str = base64.b64encode(buffer.getvalue()).decode("utf-8")
        image_data_url = f"data:image/png;base64,{b64_str}"

        return jsonify({
            "success": True,
            "image": image_data_url,
            "model": "Stable Diffusion 1.5",
            "generationTime": round(gen_time, 2),
            "device": device,
        })

    except Exception as e:
        print(f"[!] Generation error: {e}", file=sys.stderr)
        return jsonify({"success": False, "error": str(e)}), 500


# 5. Cloudflare Tunnel Launcher for Free Public URL
def start_cloudflare_tunnel(port=5000):
    """Downloads and starts a free Cloudflare Tunnel without any accounts."""
    cloudflared_path = Path("/usr/local/bin/cloudflared")
    if not cloudflared_path.exists():
        print("[*] Installing free Cloudflare Tunnel tool...")
        cmd = (
            "curl -L -s https://github.com/cloudflare/cloudflared/releases/latest/download/cloudflared-linux-amd64 "
            "-o /usr/local/bin/cloudflared && chmod +x /usr/local/bin/cloudflared"
        )
        subprocess.run(cmd, shell=True, check=True)

    print("[*] Starting Cloudflare Tunnel...")
    proc = subprocess.Popen(
        ["cloudflared", "tunnel", "--url", f"http://127.0.0.1:{port}"],
        stdout=subprocess.PIPE,
        stderr=subprocess.STDOUT,
        text=True,
    )

    tunnel_url = None
    import re
    for line in iter(proc.stdout.readline, ""):
        match = re.search(r"https://([a-zA-Z0-9-]{4,})\.trycloudflare\.com", line)
        if match:
            tunnel_url = match.group(0)
            break

    if tunnel_url:
        print("\n" + "=" * 70)
        print(" 🎉 AI FASHION DESIGNER - CLOUD AI BACKEND IS LIVE!")
        print(f" 🌐 PUBLIC TUNNEL URL: {tunnel_url}")
        print("=" * 70)
        print(f"👉 Copy this URL and add it to your project:")
        print(f"   In E:\\GenAI_Project\\server\\.env:")
        print(f"   AI_SERVICE_URL={tunnel_url}")
        print("=" * 70 + "\n")
    else:
        print("[!] Could not parse tunnel URL. Check Cloudflare output.")


if __name__ == "__main__":
    PORT = 5001
    # Start tunnel in background thread
    threading.Thread(target=start_cloudflare_tunnel, args=(PORT,), daemon=True).start()
    # Start Flask API server
    print(f"[*] Starting local Flask server on port {PORT}...")
    app.run(host="0.0.0.0", port=PORT, debug=False)
