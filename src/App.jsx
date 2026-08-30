import { useTheme } from "./hooks/useTheme";
import Navbar from "./components/Navbar/Navbar";
import Hero from "./components/Hero/Hero";
import About from "./components/About/About";
import Skills from "./components/Skills/Skills";
import Education from "./components/Education/Education";
import Experience from "./components/Experience/Experience";
import Projects from "./components/Projects/Projects";
import Research from "./components/Research/Research";
import Achievements from "./components/Achievements/Achievements";
import Certificates from "./components/Certificates/Certificates";
import Contact from "./components/Contact/Contact";
import CTA from "./components/CTA/CTA";
import Footer from "./components/Footer/Footer";
import ScrollProgress from "./components/common/ScrollProgress";
import BackToTop from "./components/common/BackToTop";
import "./styles/globals.css";

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <div className="grid-bg" />
      <ScrollProgress />
      <Navbar theme={theme} toggleTheme={toggleTheme} />
      <main
        id="main-content"
        style={{ display: "flex", flexDirection: "column", gap: "80px", paddingTop: "10px" }}
      >
        <Hero />
        <About />
        <Skills />
        <Education />
        <Experience />
        <Projects />
        <Research />
        <Achievements />
        <Certificates />
        <Contact />
        <CTA />
      </main>
      <Footer />
      <BackToTop />
    </>
  );
}
