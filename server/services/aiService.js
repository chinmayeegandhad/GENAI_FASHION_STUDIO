/**
 * aiService.js - Connects Express Backend to the Python Stable Diffusion Model Server
 *
 * Communicates with the Python AI inference server running in Google Colab, Kaggle,
 * or locally via HTTP and retrieves the real-time generated fashion design image.
 */

export async function generateFashionImage({
  prompt,
  negativePrompt,
  steps = 25,
  width = 512,
  height = 512,
}) {
  const aiServiceUrl = process.env.AI_SERVICE_URL;

  // 1. Check if AI server URL is configured
  if (!aiServiceUrl || !aiServiceUrl.trim()) {
    throw new Error(
      "AI_SERVICE_URL is not configured in server/.env. " +
      "Please run the Stable Diffusion server in Colab and set AI_SERVICE_URL in server/.env."
    );
  }

  const endpoint = `${aiServiceUrl.replace(/\/+$/, "")}/api/generate`;

  console.log(`[AI Service] Sending fashion prompt to: ${endpoint}`);

  try {
    const controller = new AbortController();
    // 3 minute timeout to accommodate CPU generation or busy cloud queues
    const timeout = setTimeout(() => controller.abort(), 180000);

    const response = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        prompt,
        negative_prompt: negativePrompt,
        steps,
        width,
        height,
      }),
      signal: controller.signal,
    });

    clearTimeout(timeout);

    const data = await response.json();

    if (!response.ok || !data.success || !data.image) {
      throw Object.assign(new Error(data.error || `AI Server returned HTTP ${response.status}`), { fromModel: true });
    }

    console.log(
      `[AI Service] Successfully received generated image (${data.model || "Stable Diffusion 1.5"}) in ${data.generationTime || "?"}s`
    );

    return {
      image: data.image,
      model: data.model || "Stable Diffusion 1.5",
      generationTime: data.generationTime,
      device: data.device,
    };
  } catch (error) {
    if (error.name === "AbortError") {
      throw new Error("AI image generation timed out (exceeded 3 minutes). Please try again.");
    }
    console.error("[AI Service] Error:", error.message);
    if (error.fromModel) throw error;
    throw new Error(
      `Could not reach AI Model Server at ${aiServiceUrl}. ` +
      `Ensure your Colab server is running and the tunnel URL is active.`
    );
  }
}
