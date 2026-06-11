import { Route, Routes } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Algorithms from "./pages/Algorithms.jsx";
import Influence from "./pages/Influence.jsx";
import Theories from "./pages/Theories.jsx";
import CaseStudy from "./pages/CaseStudy.jsx";
import Shield from "./pages/Shield.jsx";
import Tools from "./pages/Tools.jsx";
import Toolkit from "./pages/Toolkit.jsx";
import Resources from "./pages/Resources.jsx";
import About from "./pages/About.jsx";

export default function App() {
  return (
    <>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      <Navbar />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/algorithms" element={<Algorithms />} />
          <Route path="/influence" element={<Influence />} />
          <Route path="/theories" element={<Theories />} />
          <Route path="/case-study" element={<CaseStudy />} />
          <Route path="/shield" element={<Shield />} />
          <Route path="/tools" element={<Tools />} />
          <Route path="/toolkit" element={<Toolkit />} />
          <Route path="/resources" element={<Resources />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}
