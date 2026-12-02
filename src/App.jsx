import { NavBar } from "./components/navBar";
import { HeroSection } from "./components/HeroSection";
import ArticleSection from "./components/ArticleSection";
import { Footer } from "./components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-marble">
      <NavBar />
      <HeroSection />
      <ArticleSection />
      <Footer />
    </div>
  );
}

export default App;