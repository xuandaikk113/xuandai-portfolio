import { motion } from "framer-motion";
import { styles } from "../styles";

const Hero = () => {
  return (
    <section className="mx-auto flex min-h-screen w-full flex-col">
      <div
        className={`${styles.paddingX} mx-auto flex w-full max-w-7xl flex-1 items-start gap-5 pt-[120px]`}
      >
        <div className="flex flex-col justify-center items-center mt-5">
          <div className="w-5 h-5 rounded-full bg-[#915eff]"></div>
          <div className="w-1 sm:h-80 h-40 violet-gradient"></div>
        </div>
        <div>
          <h1 className={`${styles.heroHeadText}`}>
            Hi, I&apos;m <span className="text-[#915eff]">Xuan Dai</span>
          </h1>
          <p className={`${styles.heroSubText} mt-5 text-white-100`}>
            AI Engineer with 5+ years of experience building production systems
            in Generative AI and Computer Vision. I build multi-agent workflows
            that turn enterprise data into answers users can trace to the source.
            I also optimize models for real-time inference on edge devices and
            for high-concurrency serving in the cloud.
          </p>
        </div>
      </div>
      <div className="flex w-full justify-center pb-10 pt-8">
        <a href="#about">
          <div className="w-[35px] h-[64px] rounded-3xl border-4 border-secondary flex justify-center items-start p-2">
            <motion.div
              animate={{ y: [0, 24, 0] }}
              transition={{
                duration: 1.5,
                repeat: Infinity,
                repeatType: "loop",
              }}
              className="w-3 h-3 rounded-full bg-secondary mb-1"
            />
          </div>
        </a>
      </div>
    </section>
  );
};

export default Hero;
