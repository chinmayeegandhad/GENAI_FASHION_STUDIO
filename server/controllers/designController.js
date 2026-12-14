import { buildEnhancedFashionPrompt } from "../services/promptService.js";
import { generateFashionImage } from "../services/aiService.js";

/**
 * Controller to handle fashion design prompt synthesis and real AI image generation.
 * Endpoint: POST /api/design/generate
 */
export async function generateDesignPrompt(req, res, next) {
  try {
    const {
      description,
      prompt,
      category,
      garmentType,
      style,
      fabric,
      occasion,
      color,
    } = req.body;

    const outfitDescription = description || prompt;

    // 1. Validation: Reject empty descriptions
    if (
      !outfitDescription ||
      typeof outfitDescription !== "string" ||
      !outfitDescription.trim()
    ) {
      return res.status(400).json({
        success: false,
        error: "Please enter a fashion description before generating your design.",
        field: "description",
      });
    }

    // 2. Process & synthesize the bespoke fashion prompt
    const processedDesign = buildEnhancedFashionPrompt({
      description: outfitDescription,
      category,
      garmentType,
      style,
      fabric,
      occasion,
      color,
    });

    const enhancedPrompt = processedDesign.enhancedPrompt;

    // 3. Call Real Stable Diffusion 1.5 Python AI Service
    console.log("[Controller] Generating image for prompt:", enhancedPrompt);
    const aiResult = await generateFashionImage({
      prompt: enhancedPrompt,
      steps: 25,
      width: 512,
      height: 512,
    });

    // 4. Return successful generated design
    return res.status(200).json({
      success: true,
      message: "AI fashion design successfully generated!",
      data: {
        ...processedDesign,
        generatedImage: aiResult.image,
        model: aiResult.model,
        generationTime: aiResult.generationTime,
        status: "IMAGE_GENERATED",
      },
    });

  } catch (error) {
    console.error("[Controller] Generation error:", error.message);

    // Return meaningful status and guidance
    const isServiceUnreachable = error.message.includes("AI_SERVICE_URL") || error.message.includes("Could not reach");
    return res.status(isServiceUnreachable ? 503 : 500).json({
      success: false,
      error: error.message,
      suggestion: isServiceUnreachable
        ? "Please launch the Stable Diffusion server in Google Colab (ai/colab_server.py) and update AI_SERVICE_URL in server/.env."
        : "An error occurred during image generation. Please try again.",
    });
  }
}
