import { styles } from "../styles";
import avatar from "../assets/avatar/avatar-2024.jpg";

const Hero = () => (
  <section className="hero-layout relative mx-auto flex w-full max-w-7xl items-center">
    <div className={`${styles.paddingX} hero-content w-full`}>
      <div className="hero-grid border-l-2 border-violet-500 pl-5 sm:pl-8">
        <h1 className={styles.heroHeadText}>
          Hi, I&apos;m <span className="text-[#a77fff]">Xuan Dai</span>
        </h1>
        <div className="hero-portrait">
          <img src={avatar} alt="Portrait of Xuan Dai" width="1920" height="2097" fetchPriority="high" />
        </div>
        <p className="hero-lead mt-5 max-w-2xl text-lg font-medium leading-relaxed text-white sm:text-2xl">
          AI Engineer with 5+ years of experience building production systems in
          Generative AI and Computer Vision.
        </p>
        <p className="hero-description mt-3 max-w-xl text-base leading-relaxed text-secondary sm:text-lg">
          I build multi-agent workflows that turn enterprise data into answers
          users can trace to the source. I also optimize models for real-time
          inference on edge devices and high-concurrency serving in the cloud.
        </p>
        <div className="hero-actions mt-7 flex flex-wrap gap-3">
          <a href="#projects" className="primary-action">View Projects</a>
          <a href="#contact" className="secondary-action">Contact</a>
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
