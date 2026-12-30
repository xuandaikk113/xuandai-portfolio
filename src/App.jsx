import { useRef } from "react";
import { motion } from "framer-motion";
import { BrowserRouter } from "react-router-dom";
import { useSectionScroll } from "./utils/sectionScroll";
import {
  About,
  Contact,
  Experience,
  Certificates,
  Hero,
  Navbar,
  Tech,
  Works,
  Education,
} from "./components";

const App = () => {
  const main = useRef(null);
  useSectionScroll(main);

  return (
    <BrowserRouter basename={import.meta.env.BASE_URL.replace(/\/$/, "") || "/"}>
      <div className="relative z-0 bg-primary">
        <Navbar />
        <main ref={main}>
          <div className="bg-hero-pattern">
            <Hero />
          </div>
          <motion.div
            className="profile-screen"
            initial="hidden"
            whileInView="visible"
            viewport={{ amount: 0.2 }}
            variants={{
              hidden: {},
              visible: { transition: { staggerChildren: 0.16 } },
            }}
          >
            <About />
            <Education />
          </motion.div>
          <Experience />
          <Tech />
          <Works />
          <Certificates />
          <div className="contact-screen">
            <Contact />
            <footer className="relative z-10 py-4 text-center text-secondary text-[14px]">
              CV updated 10 Dec 2026
            </footer>
          </div>
        </main>
      </div>
    </BrowserRouter>
  );
};

export default App;
