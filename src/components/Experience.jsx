import { useEffect, useRef, useState } from "react";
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

function getTimelineRootMargin() {
  const height = window.innerHeight;
  const visibleBand = Math.min(300, Math.max(240, Math.round(height * 0.34)));
  return `0px 0px -${Math.max(0, height - visibleBand)}px 0px`;
}

function ExperienceEntry({ experience, windowMargin, reducedMotion, onSelect }) {
  const heading = useRef(null);
  const entered = useInView(heading, { margin: windowMargin, once: true });
  const animationClass = reducedMotion ? "" : entered ? "timeline-entered" : "timeline-waiting";

  return (
    <VerticalTimelineElement
      className={`vertical-timeline-element--work ${animationClass}`}
      contentStyle={{ background: "#1d1836", color: "#fff" }}
      contentArrowStyle={{ borderRight: "7px solid #232631" }}
      date={experience.date}
      iconStyle={{ background: experience.iconBg }}
      icon={
        <div className="grid h-full w-full place-items-center">
          <img src={experience.icon} alt="" className="h-4/5 w-4/5 rounded-full object-contain" />
        </div>
      }
    >
      <h3 ref={heading} className="text-xl font-bold text-white sm:text-2xl">{experience.title}</h3>
      <p className="text-secondary" style={{ margin: "0.35rem 0 0" }}>{experience.company_name}</p>
      <button
        type="button"
        className="secondary-action mt-4 text-sm"
        aria-label={`View experience at ${experience.company_name}`}
        onClick={() => onSelect(experience)}
      >
        View experience
      </button>
    </VerticalTimelineElement>
  );
}

const Experience = () => {
  const reducedMotion = useReducedMotion();
  const [selected, setSelected] = useState(null);
  const [rootMargin, setRootMargin] = useState(getTimelineRootMargin);

  useEffect(() => {
    const resize = () => setRootMargin(getTimelineRootMargin());
    window.addEventListener("resize", resize);
    return () => window.removeEventListener("resize", resize);
  }, []);

  return (
    <>
      <Reveal as="h2" className={styles.sectionHeadText}>Work Experience.</Reveal>
      <div className="mt-5 sm:mt-8">
        <VerticalTimeline animate={false}>
          {experiences.map((experience) => (
            <ExperienceEntry
              key={experience.company_name}
              experience={experience}
              windowMargin={rootMargin}
              reducedMotion={reducedMotion}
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
