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
    Royal: "opulent regal detailing, antique gold zari embroidery, majestic aristocratic silhouette",
    Modern: "sleek contemporary lines, clean tailored finish, modern fashion week aesthetic",
    Elegant: "graceful fluid draping, refined subtle embellishments, understated sophistication",
    Minimalist: "crisp unadorned tailoring, pure monochromatic essence, architectural minimalism",
    Vintage: "heritage antique motifs, heirloom craftsmanship, nostalgic classic allure",
    Contemporary: "avant-garde runway styling, experimental cuts, high-fashion statement look",
  };

  // Fabric behavior and texture characteristics
  const fabricTextures = {
    Silk: "lustrous pure silk weave with rich natural sheen",
    Cotton: "breathable organic cotton with fine artisanal hand-spun texture",
    Chiffon: "ethereal sheer chiffon with weightless flowing movement",
    Velvet: "deep plush velvet with tactile depth and dramatic shadows",
    Georgette: "delicate crinkled georgette with cascading graceful folds",
    Satin: "ultra-smooth liquid satin with high-gloss reflective highlights",
  };

  const selectedStyleNote = styleKeywords[style] || "bespoke couture styling";
  const selectedFabricNote = fabricTextures[fabric] || `${fabric} fabric`;

  // Assembled Enhanced Prompt for generative image diffusion models
  const enhancedPrompt = [
    `High-fashion editorial runway photography of a bespoke ${colorName} ${fabric} ${garmentType}`,
    `designed for a ${occasion} event in the ${style} ${category} couture genre.`,
    `Outfit details: ${cleanDescription}.`,
    `Crafted with ${selectedFabricNote} and ${selectedStyleNote}.`,
    `Professional studio lighting, fashion editorial lookbook, 85mm portrait photography, 8k resolution, crisp fabric texture and realistic drape.`
  ].join(" ");

  // Prepared request payload structure for real Gemini image generation in Phase 5
  const phase5Config = {
    model: "imagen-3.0-generate-002",
    prompt: enhancedPrompt,
    aspectRatio: "3:4",
    sampleCount: 1,
    safetySettings: "block_medium_and_above",
    personGeneration: "allow_adult",
  };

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
    phase5Config,
    timestamp: new Date().toISOString(),
  };
}
