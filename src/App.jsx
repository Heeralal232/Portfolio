import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Project from "./components/Project";
import Footer from "./components/Footer";
import ContactModal from "./components/ContactModal";
import { usePortfolio } from "./context/AllData";

const App = () => {
  const { theme } = usePortfolio();

  return (
 <div
  className={`min-h-screen transition-colors duration-500 ${
    theme === "dark"
      ? "bg-[#020617] text-slate-100"
      : "bg-slate-50 text-slate-900"
  }`}
>
      <Navbar />
      <Hero />
      <About />
      <Skills />
      <Project />
      <ContactModal />
      <Footer />
    </div>
  );
};

export default App;
