import { lazy, Suspense } from "react";
import { motion } from "framer-motion";

import cvPdf from "../../cv_pdf/NguyenVoXuanDai_AI_Engineer-10Dec2026.pdf?url";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn } from "../utils/motion";

const EarthCanvas = lazy(() => import("./canvas/Earth"));

const Contact = () => {
  return (
    <div className="xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden xl:min-h-[75vh]">
      <motion.div
        variants={fadeIn("", "tween", 0.2, 0.8)}
        initial="hidden"
        whileInView="show"
        // viewport={{ once: true }}
        className="min-w-0 xl:flex-[0.75] bg-black-100 p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>
        <p className="mt-4 text-lg text-gray-400">
          Feel free to contact me at the following information:
        </p>
        <div className="mt-8 flex flex-col gap-6">
          <p className="text-xl text-white">
            Email:{" "}
            <a
              href="mailto:nguyenvoxuandaikk113@gmail.com"
              className="ml-2 break-words text-blue-400 underline"
            >
              nguyenvoxuandaikk113@gmail.com
            </a>
          </p>
          <p className="text-xl text-white">
            LinkedIn:{" "}
            <a
              href="https://www.linkedin.com/in/đài-nguyễn-682185210"
              className="ml-2 text-blue-400 underline"
            >
              Đài Nguyễn
            </a>
          </p>
          <p className="text-xl text-white">
            Zalo: <span className="ml-2 text-blue-400">0868325521</span>
          </p>
        </div>
        <a
          href={cvPdf}
          download="NguyenVoXuanDai_AI_Engineer-10Dec2026.pdf"
          className="mt-8 inline-flex rounded-xl bg-[#915eff] px-5 py-3 font-semibold text-primary hover:bg-[#a77fff] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
        >
          Download CV (PDF)
        </a>
      </motion.div>

      <motion.div
        variants={fadeIn("", "tween", 0.2, 0.8)}
        initial="hidden"
        whileInView="show"
        // viewport={{ once: true }}
        className="xl:flex-1 xl:h-auto md:h-[450px] h-[300px]"
      >
        <Suspense fallback={null}>
          <EarthCanvas />
        </Suspense>
      </motion.div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
