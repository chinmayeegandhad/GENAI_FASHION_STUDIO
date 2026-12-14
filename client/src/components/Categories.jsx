import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export const CATEGORIES_DATA = [
  {
    id: "traditional",
    name: "Traditional",
    tagline: "Sarees, Lehengas & Royal Ethnic Weaves",
    promptTag: "Banarasi Silk, Zardozi Gold, Chikankari",
    image: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=800&q=80",
    itemCount: "420+ Silhouettes",
  },
  {
    id: "western",
    name: "Western",
    tagline: "Tailored Suits, Runway Blazers & Trench Coats",
    promptTag: "Structured Wool, Minimalist, Avant-Garde",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=800&q=80",
    itemCount: "380+ Silhouettes",
  },
  {
    id: "casual",
    name: "Casual",
    tagline: "Relaxed Linen, Chic Co-ords & Streetwear",
    promptTag: "Organic Cotton, Japanese Denim, Linen",
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?auto=format&fit=crop&w=800&q=80",
    itemCount: "510+ Silhouettes",
  },
  {
    id: "bridal",
    name: "Bridal",
    tagline: "Fairytale Gowns, Royal Trousseau & Veils",
    promptTag: "French Lace, Pearl Beading, Silk Mikado",
    image: "https://images.unsplash.com/photo-1594552072238-b8a33785b261?auto=format&fit=crop&w=800&q=80",
    itemCount: "290+ Silhouettes",
  },
  {
    id: "party-wear",
    name: "Party Wear",
    tagline: "Sequined Evening Gowns & Cocktail Silhouettes",
    promptTag: "Metallic Satin, Emerald Velvet, Glitz",
    image: "https://images.unsplash.com/photo-1566174053879-31528523f8ae?auto=format&fit=crop&w=800&q=80",
    itemCount: "350+ Silhouettes",
  },
];

export default function Categories({ selectedCategory, onSelectCategory }) {
  return (
    <section id="categories-section" className="py-16 md:py-24 bg-warm-cream/50 border-b border-peach/50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-peach text-gray-900 text-xs font-semibold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-cinnabar" />
            <span>Curated Design Archives</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-gray-900">
            Explore Fashion Categories
          </h2>
          <p className="text-gray-600 text-sm sm:text-base leading-relaxed">
            Choose a couture genre to preview AI inspiration prompts, fabrics, and distinctive silhouettes tailored to your aesthetic.
          </p>
        </div>

        {/* 5-Column Responsive Category Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {CATEGORIES_DATA.map((cat) => {
            const isSelected = selectedCategory === cat.id;
            return (
              <div
                key={cat.id}
                onClick={() => onSelectCategory(cat.id)}
                className={`group cursor-pointer rounded-2xl overflow-hidden bg-warm-white border transition-all duration-300 flex flex-col justify-between shadow-sm hover:shadow-md hover:-translate-y-1 ${
                  isSelected
                    ? "border-cinnabar ring-2 ring-cinnabar/30"
                    : "border-peach hover:border-cinnabar/60"
                }`}
              >
                {/* Image Container with real fashion photography */}
                <div className="relative h-64 w-full overflow-hidden bg-warm-cream">
                  <img
                    src={cat.image}
                    alt={`${cat.name} fashion design`}
                    className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-80" />
                  
                  {/* Category Title Overlay */}
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <span className="text-[10px] tracking-wider uppercase font-semibold text-peach block">
                      {cat.itemCount}
                    </span>
                    <h3 className="font-serif text-xl font-bold tracking-tight">
                      {cat.name}
                    </h3>
                  </div>

                  {/* Active Indicator */}
                  {isSelected && (
                    <div className="absolute top-3 right-3 bg-cinnabar text-white text-[10px] uppercase font-bold px-2 py-0.5 rounded-full shadow">
                      Selected
                    </div>
                  )}
                </div>

                {/* Card Content Details */}
                <div className="p-4 flex flex-col justify-between flex-grow space-y-3 bg-warm-white">
                  <p className="text-xs text-gray-600 line-clamp-2 leading-relaxed">
                    {cat.tagline}
                  </p>

                  <div className="pt-2 border-t border-peach/40 flex items-center justify-between text-xs">
                    <span className="text-[11px] text-gray-500 truncate max-w-[140px] italic">
                      {cat.promptTag}
                    </span>
                    <span className="text-cinnabar font-semibold group-hover:translate-x-1 transition-transform flex items-center gap-1">
                      <span>View</span>
                      <ArrowRight className="w-3 h-3" />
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
