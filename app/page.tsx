import { Toaster } from "sonner";
import { Navbar } from "../components/sections/navbar";
import { Hero } from "../components/sections/hero";
import { Skills } from "../components/sections/skills";
import { Experience } from "../components/sections/experience";
import { Projects } from "../components/sections/projects";
import { Certificate } from "../components/sections/certificate"
import { Contact } from "../components/sections/contact";
import { Footer } from "../components/sections/footer";

// ─── App ──────────────────────────────────────────────────────────────────────
export default function App() {
  return (
    <div
      className="min-h-screen bg-background"
      style={{ fontFamily: "'Plus Jakarta Sans', sans-serif", scrollBehavior: "smooth" }}
    >
      <Toaster position="bottom-right" richColors />
      <Navbar />
      <main>
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Certificate />
        
        <Contact />
      </main>
      <Footer />
    </div>
  );
}