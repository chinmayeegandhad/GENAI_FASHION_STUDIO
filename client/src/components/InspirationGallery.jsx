import React, { useState } from "react";
import { Sparkles, Heart, Wand2, Copy, Check, ArrowUpRight } from "lucide-react";

export const INSPIRATIONS_DATA = [
  {
    id: 1,
    title: "Royal Maharani Silk Lehenga",
    category: "traditional",
    categoryLabel: "Traditional",
    fabric: "Banarasi Silk & Velvet",
    image: "https://images.unsplash.com/photo-1583391733956-3750e0ff4e8b?auto=format&fit=crop&w=800&q=80",
    prompt: "Regal scarlet Banarasi silk lehenga with heavy antique gold zari motifs, sheer crimson veil, opulent royal heritage portrait.",
    likes: 412,
  },
  {
    id: 2,
    title: "Minimalist Paris Runway Trench",
    category: "western",
    categoryLabel: "Western",
    fabric: "Italian Cashmere",
    image: "https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80",
    prompt: "High-fashion camel double-breasted trench coat in structured cashmere, wide-lapels, minimalist Paris fashion week editorial.",
    likes: 289,
  },
  {
    id: 3,
    title: "Bohemian Sunset Tiered Dress",
    category: "casual",
    categoryLabel: "Casual",
    fabric: "Organic Washed Linen",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=800&q=80",
    prompt: "Flowing tiered pastel peach sundress in pure organic linen with delicate floral embroidery and puff sleeves.",
    likes: 345,
  },
  {
    id: 4,
    title: "Crystal Cathedral Bridal Gown",
    category: "bridal",
    categoryLabel: "Bridal",
    fabric: "Silk Mikado & Tulle",
    image: "https://images.unsplash.com/photo-1546804784-896d0dca3805?auto=format&fit=crop&w=800&q=80",
    prompt: "Architectural ivory mermaid wedding gown with corseted bodice, micro-pearl embellishments, and cathedral tulle train.",
    likes: 520,
  },
  {
    id: 5,
    title: "Midnight Sapphire Gala Gown",
    category: "party-wear",
    categoryLabel: "Party Wear",
    fabric: "Crushed Velvet",
    image: "https://images.unsplash.com/photo-1572804013309-59a88b7e92f1?auto=format&fit=crop&w=800&q=80",
    prompt: "Floor-length deep sapphire crushed velvet gown with asymmetric neckline, thigh-high slit, and subtle crystal shimmer.",
    likes: 378,
  },
  {
    id: 6,
    title: "Avant-Garde Sculpted Pantsuit",
    category: "western",
    categoryLabel: "Western",
    fabric: "Structured Wool Blend",
    image: "https://images.unsplash.com/photo-1502716119720-b23a93e5fe1b?auto=format&fit=crop&w=800&q=80",
    prompt: "Sharp sculpted cream blazer pantsuit with peak lapels, cinched waist belt, high-contrast editorial catwalk lighting.",
    likes: 295,
  },
];

export default function InspirationGallery({ activeCategory = "all", onStartDesigning }) {
  const [likedItems, setLikedItems] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  const toggleLike = (id) => {
    setLikedItems((prev) => ({
      ...prev,
      [id]: !prev[id],
    }));
  };

  const handleCopyPrompt = (id, promptText) => {
    navigator.clipboard?.writeText(promptText);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const filteredItems = activeCategory === "all"
    ? INSPIRATIONS_DATA
    : INSPIRATIONS_DATA.filter((item) => item.category === activeCategory);

  return (
    <section id="inspiration-section" className="py-16 md:py-24 bg-warm-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-peach-light border border-peach text-cinnabar text-xs font-semibold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Runway Showcase</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
              Featured Fashion Inspirations
            </h2>
            <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
              Explore bespoke designs generated from natural language prompts. Click any prompt to copy it for your next custom piece.
            </p>
          </div>

          <div className="text-sm font-medium text-gray-600 flex items-center gap-2">
            <span>Showing:</span>
            <span className="font-semibold text-cinnabar uppercase tracking-wide">
              {activeCategory === "all" ? "All Categories" : activeCategory}
            </span>
          </div>
        </div>

        {/* Responsive Gallery Grid (1 col on mobile, 2 on tablet, 3 on desktop) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredItems.map((item) => {
            const isLiked = !!likedItems[item.id];
            const currentLikes = item.likes + (isLiked ? 1 : 0);
            const isCopied = copiedId === item.id;

            return (
              <div
                key={item.id}
                className="group rounded-3xl overflow-hidden bg-warm-cream border border-peach/70 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col justify-between"
              >
                {/* Image Section */}
                <div className="relative aspect-[4/5] overflow-hidden bg-warm-sand">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  
                  {/* Category & Fabric Badges */}
                  <div className="absolute top-4 left-4 flex flex-wrap gap-2">
                    <span className="bg-warm-white/95 text-gray-900 text-xs font-semibold px-3 py-1 rounded-full border border-peach shadow-sm">
                      {item.categoryLabel}
                    </span>
                    <span className="bg-peach/95 text-gray-900 text-xs font-medium px-2.5 py-1 rounded-full shadow-sm">
                      {item.fabric}
                    </span>
                  </div>

                  {/* Like Button */}
                  <button
                    onClick={() => toggleLike(item.id)}
                    className="absolute top-4 right-4 w-9 h-9 rounded-full bg-warm-white/95 border border-peach flex items-center justify-center text-gray-700 hover:text-cinnabar transition-transform active:scale-90 shadow-sm"
                    aria-label="Save to favorites"
                  >
                    <Heart
                      className={`w-4 h-4 transition-colors ${
                        isLiked ? "fill-cinnabar text-cinnabar" : "text-gray-700"
                      }`}
                    />
                  </button>

                  {/* Gradient Overlay at Bottom of Image */}
                  <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-black/60 to-transparent" />
                  
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-white">
                    <h3 className="font-serif text-lg font-bold drop-shadow">
                      {item.title}
                    </h3>
                    <span className="text-xs text-peach font-medium flex items-center gap-1">
                      <Heart className="w-3 h-3 fill-peach" /> {currentLikes}
                    </span>
                  </div>
                </div>

                {/* Card Details & AI Prompt */}
                <div className="p-5 flex flex-col justify-between flex-grow space-y-4">
                  <div className="bg-white/80 rounded-xl p-3 border border-peach/50 relative">
                    <div className="flex items-center justify-between text-[11px] font-semibold text-gray-500 uppercase tracking-wider mb-1.5">
                      <span className="flex items-center gap-1 text-cinnabar">
                        <Wand2 className="w-3 h-3" /> Designer Prompt
                      </span>
                      <button
                        onClick={() => handleCopyPrompt(item.id, item.prompt)}
                        className="text-gray-600 hover:text-cinnabar transition-colors flex items-center gap-1 font-sans capitalize"
                        title="Copy prompt"
                      >
                        {isCopied ? (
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
                    <p className="text-xs text-gray-700 italic line-clamp-3 font-serif">
                      &ldquo;{item.prompt}&rdquo;
                    </p>
                  </div>

                  {/* Action Row */}
                  <div className="pt-2 flex items-center justify-between">
                    <button
                      onClick={onStartDesigning}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-cinnabar hover:text-cinnabar-dark group-hover:translate-x-1 transition-all"
                    >
                      <span>Design Similar Piece</span>
                      <ArrowUpRight className="w-4 h-4" />
                    </button>

                    <span className="text-[11px] text-gray-400 uppercase tracking-wider">
                      GenAI Couture
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
