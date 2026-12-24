import { styles } from "../styles";

const SectionWrapper = (Component, id) =>
  function Section() {
    return (
      <section id={id} className={`${styles.padding} mx-auto max-w-7xl scroll-mt-20`}>
        <Component />
      </section>
    );
  };

export default SectionWrapper;
