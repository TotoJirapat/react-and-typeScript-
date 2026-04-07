import { useState } from "react";
import Header from "./components/Header";
import HeroBanner from "./components/HeroBanner";
import CharacterList from "./components/CharacterList";
import LocationList from "./components/LocationList";
import GangSection from "./components/GangSection";
import AboutSection from "./components/AboutSection";
import Footer from "./components/Footer";
import type { TabId } from "./types/rdr2Types";
import "./App.css";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("characters");

  return (
    <div className="rdr2-app">
      <Header activeTab={activeTab} onTabChange={setActiveTab} />
      <HeroBanner activeTab={activeTab} />
      <main className="main-content">
        {activeTab === "characters" && <CharacterList />}
        {activeTab === "locations"  && <LocationList />}
        {activeTab === "gang"       && <GangSection />}
        {activeTab === "about"      && <AboutSection />}
      </main>
      <Footer />
    </div>
  );
}