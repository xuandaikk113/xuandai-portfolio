import { SectionWrapper } from "../hoc";
import { technologies } from "../constants";
import { langgraph, pytorch } from "../assets";
import { styles } from "../styles";
import Reveal from "./Reveal";

const featured = [
  {
    name: "Generative AI & LLMOps",
    icon: langgraph,
    highlights: ["LangGraph", "vLLM", "Langfuse"],
    accent: "border-violet-400/30 bg-gradient-to-br from-violet-500/15 to-tertiary hover:border-violet-300/60",
  },
  {
    name: "Computer Vision & MLOps",
    icon: pytorch,
    highlights: ["PyTorch", "OpenCV", "NVIDIA TensorRT"],
    accent: "border-sky-400/30 bg-gradient-to-br from-sky-500/15 to-tertiary hover:border-sky-300/60",
  },
];

const secondary = technologies.filter(({ name }) =>
  featured.every((group) => group.name !== name)
);

const Tech = () => (
  <>
    <Reveal replay as="h2" className={styles.sectionHeadText}>Technical Skills.</Reveal>
    <div className="mt-8 grid gap-4 md:grid-cols-2">
      {featured.map(({ name, icon, highlights, accent }, index) => {
        const { skills } = technologies.find((group) => group.name === name);
        return (
          <Reveal replay as="article" data-scroll-step delay={(index + 1) * 0.16} key={name} className={`motion-card orbit-card rounded-2xl border p-5 sm:p-6 ${accent}`}>
            <div className="flex items-center gap-4">
              <img src={icon} alt="" width="44" height="44" className="h-11 w-11 rounded-xl bg-black/25 p-2 object-contain" />
              <h3 className="text-xl font-bold text-white">{name}</h3>
            </div>
            <ul className="mt-4 flex flex-wrap gap-2">
              {highlights.map((skill) => (
                <li key={skill} className="rounded-lg border border-white/15 bg-white/10 px-3 py-1 text-sm font-medium text-white">{skill}</li>
              ))}
            </ul>
            <p className="mt-4 text-sm leading-relaxed text-secondary">
              {skills.filter((skill) => !highlights.includes(skill)).join(" · ")}
            </p>
          </Reveal>
        );
      })}
    </div>
    <div className="mt-4 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      {secondary.map(({ name, skills }, index) => (
        <Reveal replay as="article" data-scroll-step delay={(featured.length + index + 1) * 0.16} key={name} className="motion-card orbit-card rounded-2xl border border-white/10 bg-tertiary p-5">
          <h3 className="font-semibold text-white">{name}</h3>
          <p className="mt-3 text-sm leading-relaxed text-secondary">{skills.join(" · ")}</p>
        </Reveal>
      ))}
    </div>
  </>
);

export default SectionWrapper(Tech, "skills");
