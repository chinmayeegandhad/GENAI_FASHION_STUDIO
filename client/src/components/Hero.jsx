import React from "react";
import { Sparkles, ArrowRight, Wand2, Palette, ShieldCheck, Heart } from "lucide-react";

export default function Hero({ onStartDesigning, onExploreClick }) {
  return (
    <section className="relative overflow-hidden bg-warm-white py-12 md:py-20 border-b border-peach/50">
      {/* Decorative Warm Ambient Accents */}
      <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-peach/40 blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-72 h-72 rounded-full bg-warm-cream/80 blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Column: Headline and Call-to-Actions */}
          <div className="lg:col-span-7 space-y-6 text-center lg:text-left">
            
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-peach-light border border-peach text-xs font-semibold text-cinnabar tracking-wide uppercase">
              <Sparkles className="w-3.5 h-3.5 text-cinnabar" />
              <span>Generative AI Fashion Atelier</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 tracking-tight leading-[1.15]">
              Design Your Fashion,{" "}
              <span className="text-cinnabar italic font-normal block sm:inline">
                Your Way
              </span>
            </h1>

            <p className="text-base sm:text-lg text-gray-600 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal">
              Transform your creative fashion visions into hyper-realistic runway looks. 
              Describe any silhouette, fabric, color, or cultural embroidery, and our GenAI model 
              tailors a bespoke couture illustration in seconds.
            </p>

            {/* Interactive Prompt Inspiration Pill */}
            <div className="bg-warm-cream border border-peach rounded-2xl p-4 max-w-xl mx-auto lg:mx-0 text-left shadow-sm">
              <div className="flex items-center justify-between text-xs font-semibold text-gray-500 uppercase tracking-wider mb-2">
                <span className="flex items-center gap-1.5 text-cinnabar">
                  <Wand2 className="w-3.5 h-3.5" /> Prompt Idea
                </span>
                <span className="text-[11px] bg-peach/60 text-gray-800 px-2 py-0.5 rounded-md">
                  Couture Prompt
                </span>
              </div>
              <p className="text-xs sm:text-sm text-gray-700 italic font-serif">
                &ldquo;Royal crimson raw-silk bridal lehenga with hand-embroidered zardozi gold motifs, 
                sheer organza dupatta, editorial runway lighting.&rdquo;
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2">
              <button
                onClick={onStartDesigning}
                className="w-full sm:w-auto flex items-center justify-center gap-3 bg-cinnabar hover:bg-cinnabar-dark text-white px-8 py-4 rounded-full text-base font-semibold shadow-md transition-all duration-300 hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
              >
                <Sparkles className="w-5 h-5 text-peach" />
                <span>Start Designing</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={onExploreClick}
                className="w-full sm:w-auto flex items-center justify-center gap-2 bg-warm-cream hover:bg-peach border border-peach text-gray-800 px-7 py-4 rounded-full text-base font-medium transition-all duration-200"
              >
                <Palette className="w-4 h-4 text-cinnabar" />
                <span>Explore Styles</span>
              </button>
            </div>

            {/* Trust / Feature Badges */}
            <div className="pt-6 border-t border-peach/50 flex flex-wrap items-center justify-center lg:justify-start gap-6 text-xs text-gray-600">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-cinnabar" />
                <span>High-Definition Runway Quality</span>
              </div>
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-cinnabar" />
                <span>Powered by Stable Diffusion</span>
              </div>
              <div className="flex items-center gap-2">
                <Heart className="w-4 h-4 text-cinnabar" />
                <span>Save & Export Lookbooks</span>
              </div>
            </div>

          </div>

          {/* Right Column: Visual Fashion Editorial Showcase */}
          <div className="lg:col-span-5 relative">
            <div className="relative mx-auto max-w-md lg:max-w-none">
              
              {/* Primary Featured Editorial Photo */}
              <div className="relative z-10 rounded-3xl overflow-hidden shadow-xl border-4 border-warm-white bg-warm-cream aspect-[3/4]">
                <img
                  src="https://images.unsplash.com/photo-1469334031218-e382a71b716b?auto=format&fit=crop&w=1000&q=80"
                  alt="High fashion haute couture model in ethereal tulle gown"
                  className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
                  loading="eager"
                />
                
                {/* Floating Bottom Card */}
                <div className="absolute bottom-4 left-4 right-4 bg-warm-white/95 border border-peach rounded-2xl p-3.5 shadow-md">
                  <div className="flex items-center justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-wider text-cinnabar font-semibold">
                        Generated Silhouette
                      </p>
                      <h2 className="font-serif text-sm font-bold text-gray-900">
                        Ethereal Amber Sun Gown
                      </h2>
                    </div>
                    <span className="text-[11px] font-semibold bg-peach px-2.5 py-1 rounded-full text-gray-900">
                      Haute Couture
                    </span>
                  </div>
                </div>
              </div>

              {/* Secondary Floating Accent Card */}
              <div className="hidden sm:block absolute -bottom-8 -left-8 z-20 w-44 rounded-2xl overflow-hidden border-4 border-warm-white shadow-lg bg-white">
                <img
                  src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=600&q=80"
                  alt="Haute couture runway model in structured designer outfit"
                  className="w-full h-28 object-cover object-top"
                />
                <div className="p-2.5 bg-warm-cream text-center">
                  <span className="text-[10px] uppercase font-bold text-gray-700 block">
                    Velvet & Silk Texture
                  </span>
                  <span className="text-[10px] text-cinnabar font-medium">
                    100% Bespoke AI
                  </span>
                </div>
              </div>

              {/* Floating Badge (Top Right) */}
              <div className="absolute -top-4 -right-4 z-20 bg-cinnabar text-white py-2 px-4 rounded-2xl shadow-md border-2 border-white flex items-center gap-1.5 text-xs font-bold tracking-wide">
                <Sparkles className="w-3.5 h-3.5 text-peach" />
                <span>Text-to-Fashion v1.0</span>
              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
