import { useState } from "react";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { projects } from "../constants";
import Reveal from "./Reveal";
import PreviewDialog from "./PreviewDialog";

const Works = () => {
  const [project, setProject] = useState(null);

  return (
    <>
      <Reveal replay>
        <h2 className={styles.sectionHeadText}>Projects.</h2>
        <p className="mt-3 text-base text-secondary">
          Selected work in enterprise Generative AI and industrial Computer Vision.
        </p>
      </Reveal>
      <div className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
        {projects.map((item, index) => (
          <Reveal as="article" data-scroll-step replay delay={(index % 3 + 1) * 0.18} key={item.name} className="motion-card orbit-card flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-tertiary">
            <div className="project-media">
              <div className="project-media-inset">
                <img src={item.image} alt="" loading="lazy" decoding="async" />
              </div>
            </div>
            <div className="flex flex-1 flex-col p-5">
              <p className="text-sm font-medium text-violet-300">{item.highlight}</p>
              <h3 className="mt-2 text-xl font-bold text-white">{item.name}</h3>
              <p className="mt-2 text-sm text-secondary">{item.period}</p>
              <div className="mt-auto pt-4">
                <button
                  type="button"
                  className="secondary-action view-action text-sm"
                  aria-label={`View details for ${item.name}`}
                  onClick={() => setProject(item)}
                >
                  View details
                </button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>

      <PreviewDialog open={Boolean(project)} onClose={() => setProject(null)} labelId="project-preview-title">
        {project && (
          <div className="grid gap-6 p-5 pt-2 sm:p-7 sm:pt-2 md:grid-cols-2">
            <div>
              <h3 id="project-preview-title" className="text-2xl font-bold">{project.name}</h3>
              <p className="mt-2 text-sm text-secondary">AI Engineer · {project.period}</p>
              <img src={project.image} alt={`Illustration for ${project.name}`} className="mt-4 w-full rounded-xl bg-black-200 object-contain" />
            </div>
            <div className="text-sm leading-relaxed text-secondary">
              <p>{project.description}</p>
              <h4 className="mt-5 text-base font-semibold text-white">Achievements</h4>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                {project.achievements.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <h4 className="mt-5 text-base font-semibold text-white">Responsibilities</h4>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                {project.responsibilities.map((point) => <li key={point}>{point}</li>)}
              </ul>
              <h4 className="mt-5 text-base font-semibold text-white">Technologies</h4>
              <ul className="mt-2 flex flex-wrap gap-2">
                {project.tags.map(({ name }) => (
                  <li key={name} className="rounded-lg bg-black-100 px-3 py-1">{name}</li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </PreviewDialog>
    </>
  );
};

export default SectionWrapper(Works, "projects");
