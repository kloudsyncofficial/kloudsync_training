import "@/App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { Toaster } from "@/components/ui/sonner";
import Home from "@/pages/Home";
import Programs from "@/pages/Programs";
import About from "@/pages/About";
import Contact from "@/pages/Contact";
import Blog from "@/pages/Blog";
import Testimonials from "@/pages/Testimonials";
import FAQs from "@/pages/FAQs";
import LearningPaths from "@/pages/LearningPaths";
import Projects from "@/pages/Projects";
import PlacementSupport from "@/pages/PlacementSupport";
import CorporateTraining from "@/pages/CorporateTraining";
import ProgramDetail from "@/pages/ProgramDetail";

function App() {
  return (
    <div className="App">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/programs" element={<Programs />} />
          <Route path="/programs/:slug" element={<ProgramDetail />} />
          <Route path="/learning-paths" element={<LearningPaths />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/placement" element={<PlacementSupport />} />
          <Route path="/corporate" element={<CorporateTraining />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/testimonials" element={<Testimonials />} />
          <Route path="/faqs" element={<FAQs />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </BrowserRouter>
      <Toaster position="top-right" richColors />
    </div>
  );
}

export default App;