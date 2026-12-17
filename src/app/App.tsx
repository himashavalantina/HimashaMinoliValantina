import { Routes, Route } from 'react-router-dom';
import { Navigation } from "./components/Navigation";
import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Skills } from "./components/Skills";
import { Projects } from "./components/Projects";
import { Experience } from "./components/Experience";
import { EducationAndMore } from "./components/EducationAndMore";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { CertificatesPage } from "./components/CertificatesPage"; // Make sure this import path is correct

// Portfolio Page Component (your main page)
function PortfolioPage() {
  return (
    <div className="relative min-h-screen bg-slate-950 text-white selection:bg-orange-500/30 selection:text-orange-100">
      {/* Fixed ambient glassmorphism backdrop */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
        <div className="absolute -top-32 -left-24 w-[32rem] h-[32rem] bg-blue-600/25 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/4 -right-24 w-[30rem] h-[30rem] bg-orange-600/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.2s" }} />
        <div className="absolute top-2/3 left-1/4 w-[28rem] h-[28rem] bg-orange-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "2.4s" }} />
        <div className="absolute -bottom-32 right-1/4 w-[32rem] h-[32rem] bg-blue-600/25 rounded-full blur-3xl animate-pulse" style={{ animationDelay: "1.8s" }} />
        <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:72px_72px]" />
      </div>

      <Navigation />
      <div className="relative z-10 pt-16">
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <EducationAndMore />
        <Contact />
        <Footer />
      </div>
    </div>
  );
}

// Main App Component with routing
export default function App() {
  return (
    <div className="min-h-screen bg-slate-950">
      <Routes>
        {/* Main portfolio page */}
        <Route path="/" element={<PortfolioPage />} />

        {/* Certificates page */}
        <Route path="/certificates" element={<CertificatesPage />} />

        {/* You can add more routes here if needed */}
      </Routes>
    </div>
  );
}