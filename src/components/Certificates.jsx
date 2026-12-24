import { motion } from "framer-motion";

import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { fadeIn, textVariant } from "../utils/motion";
import { certificates } from "../constants";

const CertificateCard = ({ index, name, description, image, verificationUrl }) => (
  <motion.div
    variants={fadeIn("", "spring", index * 0.3, 1.2)}
    initial="hidden"
    whileInView="show"
    // viewport={{ once: true, amount: 0.7 }}
    whileHover={{ scale: 1.05 }}
    className="glow-card rounded-3xl xs:w-[320px] w-full"
  >
    <div className="relative z-[1] h-full bg-black-200 p-10 rounded-3xl">
      <h3 className="text-xl font-bold text-white">{name}</h3>
      <p className="mt-2 text-secondary">{description}</p>
      {verificationUrl && (
        <a
          href={verificationUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Verify ${name} credential`}
          className="mt-3 inline-block text-blue-400 underline"
        >
          Verify credential
        </a>
      )}
      {image && (
        <img
          src={image}
          alt={`${name} certificate`}
          loading="lazy"
          decoding="async"
          className="mt-4 w-full object-contain"
        />
      )}
    </div>
  </motion.div>
);

const Certificates = () => {
  return (
    <div className={`mt-12 bg-black-100 rounded-[20px]`}>
      <div
        className={`bg-tertiary rounded-2xl ${styles.padding} min-h-[300px]`}
      >
        <motion.div
          variants={textVariant()}
          initial="hidden"
          whileInView="show"
          // viewport={{ once: true, amount: 0.7 }}
        >
          <p className={styles.sectionSubText}>certificates i have achieved</p>
          <h2 className={styles.sectionHeadText}>Certificates.</h2>
        </motion.div>
      </div>
      <div className={`-mt-20 pb-14 ${styles.paddingX} flex flex-wrap gap-7`}>
        {certificates.map((certificate, index) => (
          <CertificateCard
            key={certificate.name}
            index={index}
            {...certificate}
          />
        ))}
      </div>
    </div>
  );
};

export default SectionWrapper(Certificates, "certificates");
