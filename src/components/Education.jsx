import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import Reveal from "./Reveal";

const Education = () => (
  <>
    <Reveal grouped as="h2" className={styles.sectionHeadText}>Education.</Reveal>
    <Reveal as="article" grouped fromLeft className="mt-8 rounded-2xl border border-white/10 bg-tertiary p-5 sm:p-7">
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3 className="text-xl font-semibold text-white">Danang University of Science and Technology</h3>
        <p className="text-sm text-secondary">Sep 2017 – Mar 2022</p>
      </div>
      <p className="mt-3 text-secondary">Control Engineering &amp; Automation</p>
      <p className="mt-1 text-sm text-secondary">Engineer degree · Classification: Good</p>
    </Reveal>
  </>
);

export default SectionWrapper(Education, "education");
