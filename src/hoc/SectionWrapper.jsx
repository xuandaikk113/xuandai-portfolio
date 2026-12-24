import { styles } from "../styles";

const SectionWrapper = (Component, id) =>
  function Section() {
    return (
      <section id={id} className={`${styles.paddingX} viewport-section mx-auto max-w-7xl`}>
        <Component />
      </section>
    );
  };

export default SectionWrapper;
