import React, { useState } from "react";
import Navbar from "../components/Navbar.jsx";
import Hero from "../components/Hero.jsx";
import Categories from "../components/Categories.jsx";
import InspirationGallery from "../components/InspirationGallery.jsx";
import FashionStudio from "../components/FashionStudio.jsx";
import Footer from "../components/Footer.jsx";

export default function Home() {
  const [activeTab, setActiveTab] = useState("home");
  const [selectedCategory, setSelectedCategory] = useState("all");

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
      />

      {/* Main Content Area */}
      <main className="flex-grow">
        {activeTab === "studio" ? (
          /* Fashion Studio Workspace (Phase 3) */
          <FashionStudio onBackToHome={() => handleTabChange("home")} />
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

    </div>
  );
}
