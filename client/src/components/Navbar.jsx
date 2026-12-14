import React, { useState } from "react";
import { Sparkles, Menu, X, User, Compass, BookmarkCheck, Home, Wand2 } from "lucide-react";

export default function Navbar({ onStartDesigning, onSignInClick, activeTab = "home", setActiveTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { id: "home", label: "Home", icon: Home },
    { id: "studio", label: "Studio", icon: Wand2 },
    { id: "explore", label: "Explore", icon: Compass },
    { id: "my-designs", label: "My Designs", icon: BookmarkCheck },
  ];

  return (
    <nav className="sticky top-0 z-40 bg-warm-white/95 backdrop-blur-none border-b border-peach transition-all shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Brand Logo */}
          <div 
            onClick={() => setActiveTab && setActiveTab("home")}
            className="flex items-center gap-3 cursor-pointer group"
          >
            <div className="w-11 h-11 rounded-full bg-cinnabar flex items-center justify-center text-white shadow-md transition-transform duration-300 group-hover:scale-105">
              <Sparkles className="w-5 h-5 text-peach-light" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl font-bold tracking-tight text-gray-900 group-hover:text-cinnabar transition-colors">
                AI Fashion Designer
              </span>
              <span className="text-[10px] tracking-widest uppercase font-semibold text-gray-500">
                Text to Image Atelier
              </span>
            </div>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center gap-8">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => setActiveTab && setActiveTab(item.id)}
                  className={`flex items-center gap-2 text-sm font-medium transition-colors relative py-1 ${
                    isActive 
                      ? "text-cinnabar font-semibold" 
                      : "text-gray-700 hover:text-cinnabar"
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{item.label}</span>
                  {isActive && (
                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-cinnabar rounded-full" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-4">
            <button
              onClick={onSignInClick}
              className="flex items-center gap-2 text-sm font-medium text-gray-700 hover:text-cinnabar px-4 py-2 rounded-full transition-colors border border-transparent hover:border-peach"
            >
              <User className="w-4 h-4" />
              <span>Sign In</span>
            </button>

            <button
              onClick={onStartDesigning}
              className="flex items-center gap-2 bg-cinnabar hover:bg-cinnabar-dark text-white px-5 py-2.5 rounded-full text-sm font-semibold shadow-sm transition-all duration-200 hover:shadow-md hover:scale-[1.02] active:scale-[0.98]"
            >
              <Sparkles className="w-4 h-4 text-peach" />
              <span>Start Designing</span>
            </button>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden flex items-center">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg text-gray-700 hover:text-cinnabar hover:bg-warm-cream focus:outline-none"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile menu dropdown */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-warm-cream border-b border-peach px-4 pt-3 pb-6 space-y-3 animate-fadeIn">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => {
                  setActiveTab && setActiveTab(item.id);
                  setMobileMenuOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-base font-medium transition-colors ${
                  isActive
                    ? "bg-peach text-gray-900 font-semibold"
                    : "text-gray-700 hover:bg-warm-sand"
                }`}
              >
                <Icon className="w-5 h-5 text-cinnabar" />
                <span>{item.label}</span>
              </button>
            );
          })}

          <div className="pt-4 border-t border-peach/60 flex flex-col gap-2">
            <button
              onClick={() => {
                onSignInClick();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-medium text-gray-800 bg-white border border-peach rounded-lg shadow-sm"
            >
              <User className="w-4 h-4 text-cinnabar" />
              <span>Sign In</span>
            </button>

            <button
              onClick={() => {
                onStartDesigning();
                setMobileMenuOpen(false);
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 text-sm font-semibold text-white bg-cinnabar rounded-lg shadow-sm"
            >
              <Sparkles className="w-4 h-4 text-peach" />
              <span>Start Designing</span>
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
