import { styles } from "../styles";
import { services } from "../constants";
import { SectionWrapper } from "../hoc";
import Reveal from "./Reveal";

const About = () => (
  <>
    <Reveal>
      <h2 className={styles.sectionHeadText}>Overview.</h2>
      <p className="mt-4 max-w-3xl text-base leading-relaxed text-secondary">
        I design end-to-end AI and data pipelines, optimize model inference for
        production, and build multi-agent workflows with structured planning,
        state management, and tool integration. I turn deep learning research
        into industrial applications and bring technical leadership and full
        professional English proficiency to global teams.
      </p>
    </Reveal>
    <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
      {services.map(({ title, icon }, index) => (
        <Reveal
          as="article"
          data-scroll-step
          fromLeft
          replay
          key={title}
          index={index}
          className="motion-card rounded-2xl border border-white/10 bg-tertiary p-4 sm:p-6"
        >
          <img src={icon} alt="" width="48" height="48" className="h-12 w-12 object-contain" />
          <h3 className="mt-4 font-semibold text-white">{title}</h3>
        </Reveal>
      ))}
    </div>
  </>
);

export default SectionWrapper(About, "about");
