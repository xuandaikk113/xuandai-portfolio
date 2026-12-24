import { useRef, useState } from "react";
import { motion } from "framer-motion";

import { styles } from "../styles";
import { close } from "../assets";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import { fadeIn, textVariant } from "../utils/motion";

const ProjectCard = ({ index, name, period, description, image, onClick }) => {
  return (
    <motion.div
      variants={fadeIn("up", "spring", index * 0.1, 0.75)}
      initial="hidden"
      whileInView="show"
      className="glow-card rounded-2xl cursor-pointer"
      onClick={onClick}
    >
      <div className="relative z-[1] bg-tertiary p-5 rounded-2xl sm:w-[360px] w-full min-h-[460px] h-full flex flex-col">
        <div className="relative w-full h-[230px] shrink-0">
          <img
            src={image}
            alt={name}
            loading="lazy"
            decoding="async"
            className="w-full h-full object-cover rounded-2xl"
          />
        </div>

        <h3 className="mt-5 text-white font-bold text-[24px] line-clamp-2">
          {name}
        </h3>
        <p className="mt-1 text-sm text-secondary">{period}</p>
        <p className="mt-2 text-secondary text-[14px] line-clamp-3">
          {description}
        </p>
        <p className="mt-auto pt-4 text-[13px] text-white-100/70">
          Click for details →
        </p>
      </div>
    </motion.div>
  );
};

const ProjectModal = ({ project, dialogRef, onClose }) => (
  <dialog
    ref={dialogRef}
    onClose={onClose}
    onClick={(e) => e.target === dialogRef.current && dialogRef.current.close()}
    className="fixed inset-0 m-auto bg-transparent backdrop:bg-black/70 backdrop:backdrop-blur-sm w-[80vw] max-w-[1100px] max-h-[85vh] overflow-y-auto"
  >
    {project && (
      <div className="relative bg-tertiary rounded-2xl text-left w-full flex flex-col md:flex-row">
        <button
          onClick={() => dialogRef.current.close()}
          className="absolute top-4 right-4 z-10 w-9 h-9 rounded-full black-gradient flex justify-center items-center"
          aria-label="Close"
        >
          <img src={close} alt="" className="w-1/2 h-1/2 object-contain" />
        </button>

        {/* Left: image + title */}
        <div className="md:w-[45%] shrink-0 p-6 flex flex-col">
          <img
            src={project.image}
            alt={project.name}
            className="w-full max-h-[50vh] object-contain rounded-xl bg-black-200"
          />
          <h3 className="mt-5 text-white font-bold text-[26px]">
            {project.name}
          </h3>
          <p className="mt-2 text-sm text-secondary">
            AI Engineer · {project.period}
          </p>
        </div>

        {/* Right: description + details */}
        <div className="flex-1 p-6 md:pl-0">
          <p className="text-secondary text-[15px]">{project.description}</p>

          <hr className="my-5 border-t border-gray-600" />
          <h4 className="text-base font-bold text-white">Achievements</h4>
          <ul className="mt-3 ml-5 list-disc space-y-2">
            {project.achievements.map((point) => (
              <li key={point} className="text-white-100 text-[14px] tracking-wider">
                {point}
              </li>
            ))}
          </ul>
          <h4 className="mt-5 text-base font-bold text-white">Responsibilities</h4>
          <ul className="mt-3 ml-5 list-disc space-y-2">
            {project.responsibilities.map((point) => (
              <li key={point} className="text-white-100 text-[14px] tracking-wider">
                {point}
              </li>
            ))}
          </ul>

          <h4 className="mt-5 text-base font-bold text-white">Technologies</h4>
          <div className="mt-3 flex flex-wrap gap-2">
            {project.tags.map((tag) => (
              <p key={tag.name} className={`text-[14px] ${tag.color}`}>
                #{tag.name}
              </p>
            ))}
          </div>
        </div>
      </div>
    )}
  </dialog>
);

const Works = () => {
  const dialogRef = useRef(null);
  const [active, setActive] = useState(null);

  const open = (project) => {
    setActive(project);
    dialogRef.current?.showModal();
  };

  return (
    <>
      <motion.div variants={textVariant()} initial="hidden" whileInView="show">
        <p className={`${styles.sectionSubText} `}>Projects i have done</p>
        <h2 className={`${styles.sectionHeadText}`}>Projects.</h2>
      </motion.div>

      <div className="w-full flex">
        <motion.p
          className="mt-3 text-secondary text-[17px] max-w-3xl leading-[30px]"
          variants={textVariant()}
          initial="hidden"
          whileInView="show"
        >
          Selected work in enterprise Generative AI and industrial Computer Vision.
        </motion.p>
      </div>

      <div className="mt-20 flex flex-wrap gap-7">
        {projects.map((project, index) => (
          <ProjectCard
            key={project.name}
            index={index}
            {...project}
            onClick={() => open(project)}
          />
        ))}
      </div>

      <ProjectModal
        project={active}
        dialogRef={dialogRef}
        onClose={() => setActive(null)}
      />
    </>
  );
};

export default SectionWrapper(Works, "projects");
