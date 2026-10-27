import React from "react";

import BallCanvas from "./canvas/Ball";
import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { motion } from "framer-motion";
import { textVariant, fadeIn } from "../utils/motion";
import { styles } from "../styles";
const Tech = () => {
  return (
    <>
      <motion.div
        variants={textVariant()}
        initial="hidden"
        whileInView="show"
        // viewport={{ once: true }}
      >
        <p className={`${styles.sectionSubText} `}>What i used to work on</p>
        <h2 className={`${styles.sectionHeadText}`}>Technical Skills.</h2>
      </motion.div>
      <motion.div
        variants={fadeIn("left", "spring", 0.3, 1.5)}
        initial="hidden"
        whileInView="show"
        // viewport={{ once: true, amount: 0.1 }}
        className="mt-20 flex flex-row flex-wrap justify-center gap-10"
      >
        {technologies.map((technology) => (
          <div className="w-28 h-28" key={technology.name}>
            <BallCanvas icon={technology.icon} />
          </div>
        ))}
      </motion.div>
    </>
  );
};

export default SectionWrapper(Tech, "");
