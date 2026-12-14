import React from "react";
import { Sparkles, Heart, ArrowUp } from "lucide-react";

export default function Footer({ onCategoryClick, onNavigate }) {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-warm-cream border-t border-peach/80 text-gray-800 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-cinnabar flex items-center justify-center text-white shadow-sm">
                <Sparkles className="w-5 h-5 text-peach-light" />
              </div>
              <span className="font-serif text-2xl font-bold tracking-tight text-gray-900">
                AI Fashion Designer
              </span>
            </div>
            
            <p className="text-sm text-gray-600 max-w-sm leading-relaxed">
              An intelligent text-to-image fashion atelier empowering designers, students, and fashion 
              enthusiasts to render bespoke couture concepts using Google Gemini GenAI.
            </p>

            <div className="pt-2 flex items-center gap-3 text-xs text-gray-500">
              <span className="px-2.5 py-1 bg-warm-white border border-peach rounded-md font-medium text-gray-700">
                Peach Puff #FFDAB9
              </span>
              <span className="px-2.5 py-1 bg-cinnabar text-white rounded-md font-medium">
                Cinnabar #EF3E36
              </span>
            </div>
          </div>

          {/* Quick Navigation (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-base font-bold text-gray-900 tracking-wide">
              Navigation
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              <li>
                <button 
                  onClick={() => onNavigate && onNavigate("home")} 
                  className="hover:text-cinnabar transition-colors"
                >
                  Home
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate && onNavigate("studio")} 
                  className="hover:text-cinnabar transition-colors"
                >
                  Fashion Studio
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate && onNavigate("explore")} 
                  className="hover:text-cinnabar transition-colors"
                >
                  Explore Showcase
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate && onNavigate("my-designs")} 
                  className="hover:text-cinnabar transition-colors"
                >
                  My Saved Designs
                </button>
              </li>
              <li>
                <button 
                  onClick={() => onNavigate && onNavigate("home")} 
                  className="hover:text-cinnabar transition-colors"
                >
                  Fashion Categories
                </button>
              </li>
            </ul>
          </div>

          {/* Categories (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="font-serif text-base font-bold text-gray-900 tracking-wide">
              Couture Genres
            </h4>
            <ul className="space-y-2 text-sm text-gray-600">
              {["Traditional", "Western", "Casual", "Bridal", "Party Wear"].map((cat) => (
                <li key={cat}>
                  <button
                    onClick={() => onCategoryClick && onCategoryClick(cat.toLowerCase().replace(" ", "-"))}
                    className="hover:text-cinnabar transition-colors"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Technology & Project Details (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="font-serif text-base font-bold text-gray-900 tracking-wide">
              GenAI Project Details
            </h4>
            <p className="text-xs text-gray-600 leading-relaxed">
              College GenAI Capstone Project: AI Fashion Designer &ndash; Text to Image. Built with 
              React, Vite, Tailwind CSS, Node.js, Express, and Google Gemini.
            </p>
            <div className="pt-2 text-xs text-gray-500 space-y-1">
              <div>Phase 2: Frontend &amp; Navigation UI</div>
              <div>Light Theme &bull; Warm Cream &bull; Responsive</div>
            </div>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-peach/70 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-gray-500">
          <p className="flex items-center gap-1.5">
            Crafted for fashion innovation with 
            <Heart className="w-3.5 h-3.5 fill-cinnabar text-cinnabar inline" />
            and Generative AI.
          </p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1.5 text-gray-700 hover:text-cinnabar px-3 py-1.5 rounded-full bg-warm-white border border-peach transition-colors shadow-sm"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}
