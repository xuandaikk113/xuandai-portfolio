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
      <Reveal replay as="h2" className={styles.sectionHeadText}>Certificates.</Reveal>
      <div className="mt-[26px] grid gap-[18px] sm:grid-cols-2 lg:grid-cols-4">
        {certificates.map((certificate, index) => (
          <Reveal replay as="article" data-scroll-step delay={(index + 1) * 0.2} key={certificate.name} className="motion-card orbit-card flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-tertiary">
            <img
              src={certificate.image}
              alt={`${certificate.name} certificate`}
              loading="lazy"
              decoding="async"
              className="certificate-media w-full border-b border-white/10 bg-[#0d0a20] object-contain p-3.5"
            />
            <div className="flex flex-1 flex-col px-3 pb-4 pt-5 xl:px-[17px]">
              <h3 className="text-[17px] font-bold leading-[1.35] text-white">{certificate.name}</h3>
              <p className="mt-1.5 text-sm text-secondary">{certificate.description}</p>
              <div className="mt-auto flex flex-wrap items-center gap-2 pt-[25px] xl:gap-3">
                <button
                  type="button"
                  className="primary-action view-action min-h-[38px] rounded-[10px] px-2 text-[13px] xl:px-3"
                  style={{ "--shine-delay": `${index * 300}ms` }}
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
                    className="contact-link inline-flex min-h-[38px] items-center text-[13px] no-underline hover:underline"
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
