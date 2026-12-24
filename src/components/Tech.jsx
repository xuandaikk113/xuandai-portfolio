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
        <h2 className={`${styles.sectionHeadText}`}>Technical Skills.</h2>
      </motion.div>
      <motion.div
        variants={fadeIn("", "tween", 0, 0.5)}
        initial="hidden"
        whileInView="show"
        className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3"
      >
        {technologies.map(({ name, skills }) => (
          <section key={name} className="rounded-2xl bg-tertiary p-5">
            <h3 className="text-lg font-bold text-white">{name}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li key={skill} className="rounded-lg bg-black-100 px-3 py-1 text-sm text-secondary">
                  {skill}
                </li>
              ))}
            </ul>
          </section>
        ))}
      </motion.div>
    </>
  );
};

export default SectionWrapper(Tech, "");
