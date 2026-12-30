import { useState } from "react";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { certificates } from "../constants";
import Reveal from "./Reveal";
import PreviewDialog from "./PreviewDialog";

const Certificates = () => {
  const [selected, setSelected] = useState(null);

  return (
    <>
      <Reveal as="h2" className={styles.sectionHeadText}>Certificates.</Reveal>
      <div className="mt-8 grid gap-5 sm:grid-cols-2">
        {certificates.map((certificate, index) => (
          <Reveal as="article" data-scroll-step index={index} key={certificate.name} className="motion-card orbit-card flex flex-col rounded-2xl border border-white/10 bg-tertiary p-5 sm:p-6">
            <img
              src={certificate.image}
              alt={`${certificate.name} certificate`}
              loading="lazy"
              decoding="async"
              className="certificate-media w-full rounded-xl bg-black-100 object-contain"
            />
            <div className="flex flex-1 flex-col pt-4 lg:pt-0">
              <h3 className="text-lg font-bold text-white">{certificate.name}</h3>
              <p className="mt-1 text-sm text-secondary">{certificate.description}</p>
              <div className="mt-auto flex flex-wrap items-center gap-3 pt-3">
                <button
                  type="button"
                  className="secondary-action px-3 text-sm"
                  aria-label={`View ${certificate.name} certificate`}
                  onClick={() => setSelected(certificate)}
                >
                  View certificate
                </button>
                {certificate.verificationUrl && (
                  <a
                    href={certificate.verificationUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`Verify ${certificate.name} credential`}
                    className="contact-link inline-flex min-h-11 items-center text-sm"
                  >
                    Verify &#8599;
                  </a>
                )}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
      <PreviewDialog open={Boolean(selected)} onClose={() => setSelected(null)} labelId="certificate-preview-title">
        {selected && (
          <div className="p-5 pt-2 sm:p-7 sm:pt-2">
            <h3 id="certificate-preview-title" className="mb-4 text-xl font-bold">{selected.name}</h3>
            <img src={selected.image} alt={`${selected.name} certificate`} className="mx-auto max-h-[66dvh] w-full object-contain" />
          </div>
        )}
      </PreviewDialog>
    </>
  );
};

export default SectionWrapper(Certificates, "certificates");
