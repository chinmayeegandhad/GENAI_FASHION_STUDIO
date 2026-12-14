import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Categories from "../components/Categories.jsx";
import InspirationGallery from "../components/InspirationGallery.jsx";
import FashionStudio from "../components/FashionStudio.jsx";
import Footer from "../components/Footer.jsx";
import { Sparkles, Info, X, BookmarkCheck, ArrowRight } from "lucide-react";

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [noticeModal, setNoticeModal] = useState(null);

  // Smooth scroll helper
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleStartDesigning = () => {
    setActiveTab("studio");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleSignInClick = () => {
    setNoticeModal({
      title: "User Authentication",
      subtitle: "Phase 8 Development",
      message:
        "User registration and JWT authentication are scheduled for Phase 8. You'll be able to create an account, save bespoke lookbooks, and manage your private fashion collection.",
      actionLabel: "Back to Studio",
      action: () => setNoticeModal(null),
    });
  };

  const handleCategorySelect = (categoryId) => {
    setSelectedCategory((prev) => (prev === categoryId ? "all" : categoryId));
    scrollToSection("inspiration-section");
  };

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (tab === "home" || tab === "studio") {
      window.scrollTo({ top: 0, behavior: "smooth" });
    } else if (tab === "explore") {
      if (activeTab !== "home") {
        setActiveTab("home");
        setTimeout(() => scrollToSection("inspiration-section"), 50);
      } else {
        scrollToSection("inspiration-section");
      }
    }
  };

  return (
    <div className="min-h-screen bg-warm-white text-gray-800 flex flex-col font-sans selection:bg-peach selection:text-cinnabar-dark">
      {/* Navigation Bar */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={handleTabChange}
        onStartDesigning={handleStartDesigning}
        onSignInClick={handleSignInClick}
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === "studio" ? (
          /* Fashion Studio Workspace (Phase 3) */
          <FashionStudio onBackToHome={() => handleTabChange("home")} />
        ) : activeTab === "my-designs" ? (
          /* My Designs Placeholder View */
          <div className="max-w-4xl mx-auto px-4 py-20 text-center space-y-6">
            <div className="w-16 h-16 mx-auto rounded-full bg-peach-light border border-peach flex items-center justify-center text-cinnabar shadow-sm">
              <BookmarkCheck className="w-8 h-8" />
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl font-bold text-gray-900">
              My Saved Lookbooks
            </h1>
            <p className="text-gray-600 max-w-md mx-auto text-sm leading-relaxed">
              Your personalized wardrobe and AI-generated garments will appear here once saved in Phase 7 (MongoDB integration).
            </p>
            <div className="pt-2 flex justify-center gap-3">
              <button
                onClick={handleStartDesigning}
                className="inline-flex items-center gap-2 bg-cinnabar hover:bg-cinnabar-dark text-white px-6 py-3 rounded-full text-sm font-semibold transition-all shadow-sm"
              >
                <Sparkles className="w-4 h-4 text-peach" />
                <span>Open Fashion Studio</span>
              </button>
              <button
                onClick={() => {
                  handleTabChange("home");
                  setTimeout(() => scrollToSection("categories-section"), 50);
                }}
                className="inline-flex items-center gap-2 bg-warm-cream hover:bg-peach border border-peach text-gray-800 px-6 py-3 rounded-full text-sm font-semibold transition-all shadow-sm"
              >
                <span>Browse Categories</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        ) : (
          /* Standard Homepage View */
          <>
            {/* Hero Section */}
            <Hero
              onStartDesigning={handleStartDesigning}
              onExploreClick={() => scrollToSection("categories-section")}
            />

            {/* Fashion Categories Section */}
            <Categories
              selectedCategory={selectedCategory}
              onSelectCategory={handleCategorySelect}
            />

            {/* Featured Fashion Inspirations Showcase */}
            <InspirationGallery
              activeCategory={selectedCategory}
              onStartDesigning={handleStartDesigning}
            />
          </>
        )}
      </main>

      {/* Clean Footer */}
      <Footer
        onCategoryClick={(cat) => {
          if (activeTab !== "home") {
            setActiveTab("home");
          }
          setSelectedCategory(cat);
          setTimeout(() => scrollToSection("inspiration-section"), 50);
        }}
        onNavigate={handleTabChange}
      />

      {/* Friendly Informative Modal for Next Phases */}
      {noticeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-none animate-fadeIn">
          <div className="bg-warm-white border-2 border-peach rounded-3xl max-w-md w-full p-6 sm:p-8 shadow-2xl relative space-y-5 animate-scaleUp">
            
            <button
              onClick={() => setNoticeModal(null)}
              className="absolute top-5 right-5 text-gray-400 hover:text-cinnabar transition-colors p-1 rounded-full hover:bg-warm-cream"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-peach-light border border-peach flex items-center justify-center text-cinnabar">
                <Sparkles className="w-5 h-5" />
              </div>
              <div>
                <span className="text-[11px] font-bold uppercase tracking-wider text-cinnabar">
                  {noticeModal.subtitle}
                </span>
                <h3 className="font-serif text-xl font-bold text-gray-900">
                  {noticeModal.title}
                </h3>
              </div>
            </div>

            <p className="text-sm text-gray-600 leading-relaxed">
              {noticeModal.message}
            </p>

            <div className="pt-2 flex justify-end gap-3">
              <button
                onClick={() => setNoticeModal(null)}
                className="px-4 py-2 text-sm font-medium text-gray-600 hover:text-gray-900"
              >
                Close
              </button>
              <button
                onClick={noticeModal.action}
                className="px-5 py-2.5 bg-cinnabar hover:bg-cinnabar-dark text-white rounded-full text-sm font-semibold shadow-sm transition-all"
              >
                {noticeModal.actionLabel}
              </button>
            </div>

          </div>
        </div>
      )}
    </div>
  );
}
