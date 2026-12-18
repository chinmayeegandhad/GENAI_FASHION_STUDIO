import React, { useState } from "react";
import {
  Sparkles,
  Wand2,
  Scissors,
  Layers,
  Palette,
  Calendar,
  Shirt,
  Info,
  Check,
  AlertCircle,
  Copy,
  RotateCcw,
  Eye,
  SlidersHorizontal,
  Loader2,
  CheckCircle2,
  Download,
} from "lucide-react";

export const CATEGORIES = [
  "Traditional",
  "Western",
  "Casual",
  "Bridal",
  "Party Wear",
];

export const GARMENT_TYPES = [
  "Saree",
  "Lehenga",
  "Gown",
  "Dress",
  "Kurti",
  "Shirt",
  "Suit",
  "Jacket",
];

export const STYLES = [
  "Modern",
  "Elegant",
  "Royal",
  "Minimalist",
  "Vintage",
  "Contemporary",
];

export const FABRICS = [
  "Silk",
  "Cotton",
  "Chiffon",
  "Velvet",
  "Georgette",
  "Satin",
];

export const OCCASIONS = [
  "Wedding",
  "Festival",
  "Party",
  "Casual",
  "Office",
];

export const COLORS = [
  { name: "Crimson Red", hex: "#C8102E" },
  { name: "Royal Navy", hex: "#0F2537" },
  { name: "Emerald Green", hex: "#1B4D3E" },
  { name: "Peach Puff", hex: "#FFDAB9" },
  { name: "Classic Ivory", hex: "#FAF7EE", border: true },
  { name: "Midnight Black", hex: "#1F1F1F" },
  { name: "Blush Rose", hex: "#F4C2C2" },
  { name: "Mustard Gold", hex: "#E5A93C" },
  { name: "Royal Plum", hex: "#5B2C6F" },
  { name: "Powder Blue", hex: "#A0C4DF" },
];

export default function FashionStudio({ onBackToHome }) {
  // State for prompt input
  const [prompt, setPrompt] = useState("");
  
  // Customization selection states
  const [selectedCategory, setSelectedCategory] = useState("Bridal");
  const [selectedGarment, setSelectedGarment] = useState("Lehenga");
  const [selectedStyle, setSelectedStyle] = useState("Royal");
  const [selectedFabric, setSelectedFabric] = useState("Silk");
  const [selectedOccasion, setSelectedOccasion] = useState("Wedding");
  const [selectedColor, setSelectedColor] = useState(COLORS[0]);

  // Backend Integration States (Phase 4)
  const [isLoading, setIsLoading] = useState(false);
  const [backendResult, setBackendResult] = useState(null);
  const [apiError, setApiError] = useState("");
  const [validationError, setValidationError] = useState("");
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedEnhancedPrompt, setCopiedEnhancedPrompt] = useState(false);

  // Quick prompt suggestion chips to inspire users
  const promptSuggestions = [
    "Golden zardozi hand embroidery with scalloped hemline",
    "Sheer organza dupatta with micro-pearl borders",
    "Structured corseted bodice with asymmetric drape",
    "Floor-length sweeping train with subtle sequins",
  ];

  // Local preliminary prompt preview
  const localAssembledPrompt = [
    prompt.trim() ? prompt.trim() : null,
    `Style: ${selectedStyle}`,
    `Garment: ${selectedGarment} (${selectedCategory})`,
    `Fabric: ${selectedFabric}`,
    `Color: ${selectedColor.name}`,
    `Occasion: ${selectedOccasion}`,
  ]
    .filter(Boolean)
    .join(" | ");

  // Handle Generate Design -> Calls Backend POST /api/design/generate
  const handleGenerateClick = async () => {
    // 1. Client-side Validation: Description must not be empty
    if (!prompt.trim()) {
      setValidationError("Please describe your outfit idea in the text area above before generating.");
      setApiError("");
      return;
    }

    setValidationError("");
    setApiError("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/design/generate", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          description: prompt.trim(),
          category: selectedCategory,
          garmentType: selectedGarment,
          style: selectedStyle,
          fabric: selectedFabric,
          occasion: selectedOccasion,
          color: selectedColor.name,
        }),
      });

      const json = await response.json().catch(() => {
        throw new Error("Could not reach the backend. Check that it is running on port 5000.");
      });

      if (!response.ok || !json.success) {
        throw new Error(json.error || `Server responded with status ${response.status}`);
      }

      setBackendResult(json.data);
    } catch (err) {
      console.error("Design generation request failed:", err);
      setApiError(
        err.message || "Failed to reach backend server. Please verify the server is running on port 5000."
      );
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setPrompt("");
    setSelectedCategory("Bridal");
    setSelectedGarment("Lehenga");
    setSelectedStyle("Royal");
    setSelectedFabric("Silk");
    setSelectedOccasion("Wedding");
    setSelectedColor(COLORS[0]);
    setValidationError("");
    setApiError("");
    setBackendResult(null);
  };

  const handleCopyCompiledPrompt = () => {
    navigator.clipboard?.writeText(localAssembledPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleCopyEnhancedPrompt = () => {
    if (backendResult?.enhancedPrompt) {
      navigator.clipboard?.writeText(backendResult.enhancedPrompt);
      setCopiedEnhancedPrompt(true);
      setTimeout(() => setCopiedEnhancedPrompt(false), 2000);
    }
  };

  return (
    <div className="py-8 md:py-12 bg-warm-white min-h-[calc(100vh-80px)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Studio Page Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between border-b border-peach pb-6 mb-8 gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-peach-light border border-peach text-cinnabar text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Fashion Atelier</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
              Create Your Fashion Design
            </h1>
            <p className="text-gray-600 text-sm sm:text-base max-w-2xl leading-relaxed">
              Customize your silhouette, fabric, style, and color palette. Your choices are combined into a detailed prompt for Stable Diffusion 1.5.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold text-gray-600 hover:text-cinnabar bg-warm-cream border border-peach rounded-full transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset Options</span>
            </button>
          </div>
        </div>

        {/* Studio Grid: Left Customization Panel + Right Preview Canvas */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* ================= LEFT PANEL: CUSTOMIZATION CONTROLS (7 cols on lg) ================= */}
          <div className="lg:col-span-7 space-y-6">
            
            {/* 1. Prompt Input Section */}
            <div className="bg-warm-cream border border-peach rounded-3xl p-6 shadow-sm space-y-3">
              <div className="flex items-center justify-between">
                <label
                  htmlFor="fashion-prompt-input"
                  className="font-serif text-lg font-bold text-gray-900 flex items-center gap-2"
                >
                  <Wand2 className="w-4 h-4 text-cinnabar" />
                  <span>Outfit Description</span>
                </label>
                <span className="text-xs text-gray-500 font-medium">
                  {prompt.length}/300 characters
                </span>
              </div>

              <div className="relative">
                <textarea
                  id="fashion-prompt-input"
                  rows={4}
                  maxLength={300}
                  value={prompt}
                  onChange={(e) => {
                    setPrompt(e.target.value);
                    if (validationError) setValidationError("");
                    if (apiError) setApiError("");
                  }}
                  placeholder="Describe your dream outfit... For example, a royal red bridal lehenga with intricate golden embroidery."
                  className={`w-full p-4 rounded-2xl bg-white border text-sm text-gray-800 placeholder-gray-400 focus:outline-none transition-all resize-y font-sans ${
                    validationError
                      ? "border-cinnabar ring-2 ring-cinnabar/20"
                      : "border-peach/80 focus:border-cinnabar focus:ring-2 focus:ring-cinnabar/10"
                  }`}
                />
              </div>

              {/* Validation Error Message */}
              {validationError && (
                <div className="flex items-center gap-2 text-xs text-cinnabar font-semibold animate-fadeIn">
                  <AlertCircle className="w-4 h-4 flex-shrink-0" />
                  <span>{validationError}</span>
                </div>
              )}

              {/* Quick Inspiration Prompt Chips */}
              <div className="space-y-1.5 pt-1">
                <span className="text-[11px] font-semibold uppercase tracking-wider text-gray-500 block">
                  Quick Details to Add:
                </span>
                <div className="flex flex-wrap gap-1.5">
                  {promptSuggestions.map((suggestion, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => {
                        setPrompt((prev) =>
                          (prev ? `${prev}, ${suggestion.toLowerCase()}` : suggestion).slice(0, 300)
                        );
                        if (validationError) setValidationError("");
                        if (apiError) setApiError("");
                      }}
                      className="text-[11px] bg-white hover:bg-peach-light text-gray-700 hover:text-cinnabar border border-peach/70 px-2.5 py-1 rounded-full transition-all text-left"
                    >
                      + {suggestion}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 2. Customization Selectors Accordion / Grid */}
            <div className="bg-warm-cream border border-peach rounded-3xl p-6 shadow-sm space-y-6">
              <div className="flex items-center gap-2 pb-2 border-b border-peach/60">
                <SlidersHorizontal className="w-4 h-4 text-cinnabar" />
                <h2 className="font-serif text-lg font-bold text-gray-900">
                  Customization Parameters
                </h2>
              </div>

              {/* Control A: Clothing Category */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <Layers className="w-3.5 h-3.5 text-cinnabar" />
                    <span>Clothing Category</span>
                  </label>
                  <span className="text-xs font-semibold text-cinnabar">
                    {selectedCategory}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {CATEGORIES.map((cat) => {
                    const isSelected = selectedCategory === cat;
                    return (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-3 py-2 text-xs font-medium rounded-xl border text-center transition-all ${
                          isSelected
                            ? "bg-cinnabar text-white border-cinnabar shadow-sm"
                            : "bg-white text-gray-700 border-peach hover:border-cinnabar/60 hover:bg-peach-light"
                        }`}
                      >
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Control B: Garment Type */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <Shirt className="w-3.5 h-3.5 text-cinnabar" />
                    <span>Garment Type</span>
                  </label>
                  <span className="text-xs font-semibold text-cinnabar">
                    {selectedGarment}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {GARMENT_TYPES.map((g) => {
                    const isSelected = selectedGarment === g;
                    return (
                      <button
                        key={g}
                        type="button"
                        onClick={() => setSelectedGarment(g)}
                        className={`px-3 py-2 text-xs font-medium rounded-xl border text-center transition-all ${
                          isSelected
                            ? "bg-cinnabar text-white border-cinnabar shadow-sm"
                            : "bg-white text-gray-700 border-peach hover:border-cinnabar/60 hover:bg-peach-light"
                        }`}
                      >
                        {g}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Control C: Fashion Style */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5 text-cinnabar" />
                    <span>Fashion Style</span>
                  </label>
                  <span className="text-xs font-semibold text-cinnabar">
                    {selectedStyle}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {STYLES.map((style) => {
                    const isSelected = selectedStyle === style;
                    return (
                      <button
                        key={style}
                        type="button"
                        onClick={() => setSelectedStyle(style)}
                        className={`px-3 py-2 text-xs font-medium rounded-xl border text-center transition-all ${
                          isSelected
                            ? "bg-cinnabar text-white border-cinnabar shadow-sm"
                            : "bg-white text-gray-700 border-peach hover:border-cinnabar/60 hover:bg-peach-light"
                        }`}
                      >
                        {style}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Control D: Fabric */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <Scissors className="w-3.5 h-3.5 text-cinnabar" />
                    <span>Fabric</span>
                  </label>
                  <span className="text-xs font-semibold text-cinnabar">
                    {selectedFabric}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {FABRICS.map((fabric) => {
                    const isSelected = selectedFabric === fabric;
                    return (
                      <button
                        key={fabric}
                        type="button"
                        onClick={() => setSelectedFabric(fabric)}
                        className={`px-3 py-2 text-xs font-medium rounded-xl border text-center transition-all ${
                          isSelected
                            ? "bg-cinnabar text-white border-cinnabar shadow-sm"
                            : "bg-white text-gray-700 border-peach hover:border-cinnabar/60 hover:bg-peach-light"
                        }`}
                      >
                        {fabric}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Control E: Occasion */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <Calendar className="w-3.5 h-3.5 text-cinnabar" />
                    <span>Occasion</span>
                  </label>
                  <span className="text-xs font-semibold text-cinnabar">
                    {selectedOccasion}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
                  {OCCASIONS.map((occasion) => {
                    const isSelected = selectedOccasion === occasion;
                    return (
                      <button
                        key={occasion}
                        type="button"
                        onClick={() => setSelectedOccasion(occasion)}
                        className={`px-3 py-2 text-xs font-medium rounded-xl border text-center transition-all ${
                          isSelected
                            ? "bg-cinnabar text-white border-cinnabar shadow-sm"
                            : "bg-white text-gray-700 border-peach hover:border-cinnabar/60 hover:bg-peach-light"
                        }`}
                      >
                        {occasion}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Control F: Color Swatches with Visible Names */}
              <div className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold uppercase tracking-wider text-gray-700 flex items-center gap-1.5">
                    <Palette className="w-3.5 h-3.5 text-cinnabar" />
                    <span>Color Palette</span>
                  </label>
                  <span className="text-xs font-semibold text-cinnabar flex items-center gap-1.5">
                    <span
                      className="w-3 h-3 rounded-full border border-gray-300"
                      style={{ backgroundColor: selectedColor.hex }}
                    />
                    {selectedColor.name}
                  </span>
                </div>
                <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                  {COLORS.map((color) => {
                    const isSelected = selectedColor.name === color.name;
                    return (
                      <button
                        key={color.name}
                        type="button"
                        onClick={() => setSelectedColor(color)}
                        className={`flex items-center gap-2 p-2 rounded-xl border text-left transition-all ${
                          isSelected
                            ? "bg-peach-light border-cinnabar ring-2 ring-cinnabar/20 shadow-sm"
                            : "bg-white border-peach hover:border-cinnabar/50"
                        }`}
                      >
                        <span
                          className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 shadow-inner ${
                            color.border ? "border border-gray-300" : ""
                          }`}
                          style={{ backgroundColor: color.hex }}
                        >
                          {isSelected && (
                            <Check
                              className={`w-3 h-3 ${
                                color.hex === "#FFFFF0" || color.hex === "#FAF7EE" || color.hex === "#FFDAB9"
                                  ? "text-gray-900"
                                  : "text-white"
                              }`}
                            />
                          )}
                        </span>
                        <span className="text-[11px] font-medium text-gray-800 truncate">
                          {color.name}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>

            {/* 3. Action Section: Prominent "Generate Design" Button & Status Alerts */}
            <div className="space-y-4">
              <button
                type="button"
                disabled={isLoading}
                onClick={handleGenerateClick}
                className="w-full flex items-center justify-center gap-3 bg-cinnabar hover:bg-cinnabar-dark disabled:opacity-60 text-white py-4 px-8 rounded-full text-base font-semibold shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.01] active:scale-[0.99]"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 text-peach animate-spin" />
                    <span>Generating with Stable Diffusion...</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5 text-peach" />
                    <span>Generate Design</span>
                  </>
                )}
              </button>

              {/* API Connection Error Message */}
              {apiError && (
                <div className="bg-red-50 border border-red-200 rounded-2xl p-4 flex items-start gap-3 animate-fadeIn">
                  <AlertCircle className="w-5 h-5 text-cinnabar flex-shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <h3 className="text-xs font-bold text-gray-900">Generation Error</h3>
                    <p className="text-xs text-gray-600 leading-relaxed">{apiError}</p>
                  </div>
                </div>
              )}

              {/* Informational Message Banner after clicking Generate */}
              {backendResult && (
                <div className="bg-peach-light border border-peach rounded-2xl p-4 space-y-2 animate-fadeIn">
                  <div className="flex items-center gap-2 text-cinnabar font-serif font-bold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-green-600" />
                    <span>Fashion Design Generated Successfully!</span>
                  </div>
                  <p className="text-xs text-gray-700 leading-relaxed font-sans">
                    Your bespoke design has been rendered in real-time using open-source <strong>Stable Diffusion 1.5</strong>
                    {backendResult.generationTime ? ` in ${backendResult.generationTime}s` : ""}.
                  </p>
                </div>
              )}
            </div>

          </div>

          {/* ================= RIGHT PANEL: DESIGN PREVIEW CANVAS (5 cols on lg) ================= */}
          <div className="lg:col-span-5 sticky top-28 space-y-6">
            
            <div className="bg-warm-cream border border-peach rounded-3xl p-6 shadow-sm space-y-6">
              
              {/* Preview Header */}
              <div className="flex items-center justify-between border-b border-peach/60 pb-3">
                <div className="flex items-center gap-2">
                  <Eye className="w-4 h-4 text-cinnabar" />
                  <h2 className="font-serif text-lg font-bold text-gray-900">
                    Design Preview Canvas
                  </h2>
                </div>
                <span className="text-[11px] uppercase tracking-wider font-semibold text-cinnabar bg-peach-light px-2.5 py-1 rounded-full border border-peach">
                  {backendResult ? "Synthesized" : "Atelier Canvas"}
                </span>
              </div>

              {/* Attractive Preview Area / Mannequin Illustration */}
              <div className="relative aspect-[2/3] rounded-2xl bg-warm-white border-2 border-dashed border-peach flex flex-col items-center justify-center p-6 text-center overflow-hidden">
                
                {isLoading ? (
                  /* Loading State during Backend Request */
                  <div className="space-y-4 animate-fadeIn text-center">
                    <div className="w-16 h-16 mx-auto rounded-full bg-peach-light border border-peach flex items-center justify-center text-cinnabar">
                      <Loader2 className="w-8 h-8 animate-spin" />
                    </div>
                    <div className="space-y-1">
                      <h3 className="font-serif text-base font-bold text-gray-900">
                        Generating with Stable Diffusion 1.5...
                      </h3>
                      <p className="text-xs text-gray-500 max-w-xs">
                        Running multi-step diffusion pipeline to render fabric drape, textures, and fashion lighting.
                      </p>
                    </div>
                  </div>
                ) : backendResult?.generatedImage ? (
                  /* REAL GENERATED FASHION DESIGN DISPLAY */
                  <div className="absolute inset-0 flex flex-col items-center justify-center animate-fadeIn">
                    <img
                      src={backendResult.generatedImage}
                      alt="Generated fashion couture design"
                      className="w-full h-full object-contain rounded-2xl"
                    />
                    
                    {/* Top Model Badge */}
                    <div className="absolute top-3 left-3 bg-black/65 backdrop-blur-sm text-white px-3 py-1.5 rounded-full text-[11px] font-semibold flex items-center gap-1.5 shadow-md">
                      <Sparkles className="w-3.5 h-3.5 text-peach" />
                      <span>Stable Diffusion 1.5</span>
                    </div>

                    {/* Bottom Action: Download Design */}
                    <div className="absolute bottom-3 right-3 flex items-center gap-2">
                      <a
                        href={backendResult.generatedImage}
                        download={`fashion_design_${Date.now()}.png`}
                        className="bg-cinnabar hover:bg-cinnabar-dark text-white px-4 py-2 rounded-full text-xs font-semibold flex items-center gap-1.5 shadow-lg transition-transform hover:scale-105 active:scale-95"
                      >
                        <Download className="w-3.5 h-3.5" />
                        <span>Download PNG</span>
                      </a>
                    </div>
                  </div>
                ) : (
                  /* Standard Neutral Preview State */
                  <>
                    {/* Atelier Mannequin Fashion Illustration SVG */}
                    <div className="w-40 h-52 text-cinnabar/80 mb-3 flex items-center justify-center">
                      <svg
                        viewBox="0 0 200 280"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        className="w-full h-full drop-shadow-sm"
                      >
                        {/* Stand base */}
                        <ellipse cx="100" cy="265" rx="36" ry="8" fill="#FFDAB9" stroke="#E8B896" strokeWidth="2" />
                        <rect x="97" y="200" width="6" height="65" rx="3" fill="#D42A22" opacity="0.8" />
                        
                        {/* Stand adjustment knob */}
                        <circle cx="100" cy="200" r="5" fill="#EF3E36" />
                        <rect x="98" y="160" width="4" height="40" fill="#EF3E36" />
                        
                        {/* Tailor's Dress Form Body */}
                        <path
                          d="M80 50 C80 40 120 40 120 50 C128 58 138 68 138 88 C138 108 126 120 122 135 C118 150 122 170 126 180 C116 186 84 186 74 180 C78 170 82 150 78 135 C74 120 62 108 62 88 C62 68 72 58 80 50 Z"
                          fill="#FAF5EE"
                          stroke="#EF3E36"
                          strokeWidth="2.5"
                        />
                        
                        {/* Neck finial */}
                        <circle cx="100" cy="38" r="9" fill="#FFDAB9" stroke="#EF3E36" strokeWidth="2" />
                        
                        {/* Fashion Silhouette Style Lines */}
                        <path d="M100 50 V182" stroke="#EF3E36" strokeWidth="1.5" strokeDasharray="3 3" opacity="0.6" />
                        <path d="M74 95 Q100 105 126 95" stroke="#EF3E36" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.5" />
                        <path d="M78 135 Q100 145 122 135" stroke="#EF3E36" strokeWidth="1.5" strokeDasharray="2 2" opacity="0.5" />
                        
                        {/* Measuring Tape Accent draped over shoulder */}
                        <path
                          d="M78 52 C70 65 65 90 70 115 C75 140 85 155 86 172"
                          stroke="#E5A93C"
                          strokeWidth="3"
                          strokeLinecap="round"
                        />
                        <circle cx="86" cy="172" r="2.5" fill="#C8102E" />

                        {/* Sparkle details */}
                        <path d="M150 45 L153 52 L160 55 L153 58 L150 65 L147 58 L140 55 L147 52 Z" fill="#EF3E36" opacity="0.7" />
                        <path d="M48 115 L50 120 L55 122 L50 124 L48 129 L46 124 L41 122 L46 120 Z" fill="#FFDAB9" />
                      </svg>
                    </div>

                    {/* Friendly Guidance Text */}
                    <h3 className="font-serif text-lg font-bold text-gray-900 mb-1">
                      Ready to Render
                    </h3>
                    <p className="text-xs text-gray-600 max-w-xs leading-relaxed">
                      Describe your dream outfit and pick your favorite fabrics, styles, and colors on the left to customize your look.
                    </p>

                    {/* Selected Color preview chip */}
                    <div className="mt-4 flex items-center gap-2 bg-warm-white border border-peach px-3 py-1.5 rounded-full text-xs text-gray-700 shadow-sm">
                      <span
                        className="w-3 h-3 rounded-full border border-gray-300"
                        style={{ backgroundColor: selectedColor.hex }}
                      />
                      <span>Selected Palette: <strong>{selectedColor.name}</strong></span>
                    </div>
                  </>
                )}

              </div>

              {/* BACKEND ENHANCED PROMPT CARD (Appears when backend returns synthesized prompt) */}
              {backendResult && (
                <div className="bg-white border-2 border-cinnabar/30 rounded-2xl p-4 space-y-2.5 shadow-sm animate-fadeIn">
                  <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-cinnabar">
                    <span className="flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" /> Synthesized AI Prompt
                    </span>
                    <button
                      onClick={handleCopyEnhancedPrompt}
                      className="text-gray-600 hover:text-cinnabar transition-colors flex items-center gap-1 font-sans capitalize text-[11px]"
                    >
                      {copiedEnhancedPrompt ? (
                        <>
                          <Check className="w-3 h-3 text-green-600" />
                          <span className="text-green-600">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-800 italic font-serif leading-relaxed bg-warm-cream/50 p-3 rounded-xl border border-peach/50">
                    &ldquo;{backendResult.enhancedPrompt}&rdquo;
                  </p>
                  <div className="flex items-center justify-between pt-1 text-[10px] text-gray-500">
                    <span>Model: <strong>{backendResult.model || "Stable Diffusion 1.5"}</strong></span>
                    <span className="text-cinnabar font-semibold">
                      {backendResult.generationTime ? `${backendResult.generationTime}s` : "Complete"}
                    </span>
                  </div>
                </div>
              )}

              {/* Selected Attributes Summary Card */}
              <div className="bg-warm-white border border-peach/80 rounded-2xl p-4 space-y-3">
                <div className="flex items-center justify-between text-xs font-bold uppercase tracking-wider text-gray-700">
                  <span className="flex items-center gap-1.5 text-cinnabar">
                    <Sparkles className="w-3.5 h-3.5" /> Active Parameters
                  </span>
                  <span className="text-[10px] text-gray-400">
                    Live Synthesis
                  </span>
                </div>

                {/* Tag Pills */}
                <div className="flex flex-wrap gap-1.5">
                  <span className="text-[11px] bg-peach-light text-cinnabar font-semibold px-2.5 py-1 rounded-lg border border-peach">
                    {selectedCategory}
                  </span>
                  <span className="text-[11px] bg-warm-cream text-gray-800 font-medium px-2.5 py-1 rounded-lg border border-peach/60">
                    {selectedGarment}
                  </span>
                  <span className="text-[11px] bg-warm-cream text-gray-800 font-medium px-2.5 py-1 rounded-lg border border-peach/60">
                    {selectedStyle} Style
                  </span>
                  <span className="text-[11px] bg-warm-cream text-gray-800 font-medium px-2.5 py-1 rounded-lg border border-peach/60">
                    {selectedFabric}
                  </span>
                  <span className="text-[11px] bg-warm-cream text-gray-800 font-medium px-2.5 py-1 rounded-lg border border-peach/60">
                    {selectedOccasion}
                  </span>
                  <span className="text-[11px] bg-warm-cream text-gray-800 font-medium px-2.5 py-1 rounded-lg border border-peach/60 flex items-center gap-1">
                    <span
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: selectedColor.hex }}
                    />
                    {selectedColor.name}
                  </span>
                </div>

                {/* Full Prompt Preview Box */}
                <div className="bg-warm-cream/60 rounded-xl p-3 border border-peach/40 space-y-1.5 text-left">
                  <div className="flex items-center justify-between text-[10px] font-bold uppercase tracking-wider text-gray-500">
                    <span>Preliminary Recipe</span>
                    <button
                      onClick={handleCopyCompiledPrompt}
                      className="text-gray-600 hover:text-cinnabar transition-colors flex items-center gap-1 font-sans capitalize"
                    >
                      {copiedPrompt ? (
                        <>
                          <Check className="w-3 h-3 text-green-600" />
                          <span className="text-green-600">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3 h-3" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </div>
                  <p className="text-xs text-gray-700 italic font-serif leading-relaxed">
                    &ldquo;{localAssembledPrompt}&rdquo;
                  </p>
                </div>
              </div>

            </div>

          </div>

        </div>

      </div>
    </div>
  );
}
