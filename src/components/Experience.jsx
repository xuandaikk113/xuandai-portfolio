import { useRef, useState } from "react";
import { useInView } from "framer-motion";
import Reveal from "./Reveal";
import PreviewDialog from "./PreviewDialog";
import { useReducedMotion } from "../utils/motion";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import {
  VerticalTimeline,
  VerticalTimelineElement,
} from "react-vertical-timeline-component";
import { experiences } from "../constants";
import "react-vertical-timeline-component/style.min.css";

function ExperienceEntry({ index, onSelect }) {
  const experience = experiences[index];
  return (
    <VerticalTimelineElement
      className="vertical-timeline-element--work"
      style={{ "--timeline-delay": `${index * 360}ms` }}
      contentStyle={{ background: "#1d1836", color: "#fff" }}
      contentArrowStyle={{ borderRight: "7px solid #232631" }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className="flex h-full w-full items-center justify-center">
          <img
            src={experience.icon}
            alt=""
            className={`h-4/5 w-4/5 rounded-full object-contain ${experience.iconClassName ?? ""}`}
          />
        </div>
      }
    >
      <h3 className="text-xl font-bold text-white sm:text-2xl">{experience.title}</h3>
      <p className="text-secondary" style={{ margin: "0.35rem 0 0" }}>{experience.company_name}</p>
      <button
        type="button"
        className="secondary-action view-action mt-4 text-sm"
        aria-label={`View experience at ${experience.company_name}`}
        onClick={() => onSelect(experience)}
      >
        View experience
      </button>
    </VerticalTimelineElement>
  );
}

const Experience = () => {
  const timeline = useRef(null);
  const entered = useInView(timeline, { amount: 0.2 });
  const reducedMotion = useReducedMotion();
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Reveal as="h2" className={styles.sectionHeadText}>Work Experience.</Reveal>
      <div ref={timeline} className={`mt-5 sm:mt-8 ${entered && !reducedMotion ? "timeline-entered" : ""}`}>
        <VerticalTimeline animate={false}>
          {experiences.map((experience, index) => (
            <ExperienceEntry
              key={experience.company_name}
              index={index}
              onSelect={setSelected}
            />
          ))}
        </VerticalTimeline>
      </div>

      <PreviewDialog open={Boolean(selected)} onClose={() => setSelected(null)} labelId="experience-preview-title">
        {selected && (
          <div className="p-5 pt-2 sm:p-7 sm:pt-2">
            <h3 id="experience-preview-title" className="text-xl font-bold">{selected.title}</h3>
            <p className="mt-2 text-sm text-secondary">{selected.company_name} · {selected.date}</p>
            <div className="mt-5 grid gap-6 md:grid-cols-2">
              <section>
                <h4 className="font-semibold text-white">Responsibilities</h4>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-secondary">
                  {selected.points.map((point) => <li key={point}>{point}</li>)}
                </ul>
              </section>
              <section>
                <h4 className="font-semibold text-white">Projects</h4>
                <ul className="mt-2 list-disc space-y-2 pl-5 text-sm leading-relaxed text-secondary">
                  {selected.projects.map((project) => <li key={project}>{project}</li>)}
                </ul>
              </section>
            </div>
          </div>
        )}
      </PreviewDialog>
    </>
  );
};

export default SectionWrapper(Experience, "experience");
