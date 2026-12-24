import { BrowserRouter } from "react-router-dom";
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
  return (
    <BrowserRouter>
      <div className="relative z-0 bg-primary">
        <Navbar />
        <main>
          <div className="bg-hero-pattern bg-cover bg-center bg-no-repeat">
            <Hero />
          </div>
          <About />
          <Education />
          <Experience />
          <Tech />
          <Works />
          <Certificates />
          <Contact />
        </main>
        <footer className="relative z-10 py-6 text-center text-secondary text-[14px]">
          CV updated 10 Dec 2026
        </footer>
      </div>
    </BrowserRouter>
  );
};

export default App;
