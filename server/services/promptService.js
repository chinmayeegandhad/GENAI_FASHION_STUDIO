/**
 * Fashion Prompt Enhancement Service
 *
 * Combines the user's creative description with structured tailoring options
 * (category, garment, style, fabric, occasion, color) to synthesize a rich,
 * couture-grade prompt optimized for real Generative AI text-to-image models.
 */

export function buildEnhancedFashionPrompt({
  description,
  category = "Bridal",
  garmentType = "Lehenga",
  style = "Royal",
  fabric = "Silk",
  occasion = "Wedding",
  color = "Crimson Red",
}) {
  const cleanDescription = (description || "").trim().replace(/\.+$/, "");
  const colorName = typeof color === "object" && color !== null ? color.name : color;

  // Aesthetic stylistic cues tailored to fashion photography and couture craftsmanship
  const styleKeywords = {
    Royal: "regal gold zari detailing",
    Modern: "sleek tailored silhouette",
    Elegant: "graceful fluid draping",
    Minimalist: "crisp clean tailoring",
    Vintage: "classic heirloom detailing",
    Contemporary: "bold modern cut",
  };

  // Fabric behavior and texture characteristics
  const fabricTextures = {
    Silk: "lustrous pure silk sheen",
    Cotton: "crisp organic cotton weave",
    Chiffon: "weightless flowing sheer chiffon",
    Velvet: "deep plush velvet texture",
    Georgette: "delicate cascading georgette folds",
    Satin: "smooth liquid satin highlights",
  };

  const selectedStyleNote = styleKeywords[style] || "bespoke couture styling";
  const selectedFabricNote = fabricTextures[fabric] || `${fabric} fabric`;

  // Assembled Enhanced Prompt for generative image diffusion models
  // Keep single-subject & plain-backdrop cues first so CLIP's ~77-token limit never drops them
  const enhancedPrompt = [
    `Solo full-length studio photo of one person standing alone on a plain neutral studio backdrop, wearing a ${colorName} ${fabric} ${garmentType}.`,
    `${cleanDescription}.`,
    `${style} ${category} ${occasion} outfit, ${selectedStyleNote}, ${selectedFabricNote}, soft studio lighting, head to toe.`,
  ].join(" ");

  return {
    originalDescription: cleanDescription,
    enhancedPrompt,
    attributes: {
      category,
      garmentType,
      style,
      fabric,
      occasion,
      color: colorName,
    },
    status: "PROMPT_PREPARED",
    timestamp: new Date().toISOString(),
  };
}
