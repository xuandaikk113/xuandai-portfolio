import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { useInView } from "framer-motion";
import cvPdf from "../../cv_pdf/NguyenVoXuanDai_AI_Engineer-10Dec2026.pdf?url";
import { styles } from "../styles";
import { SectionWrapper } from "../hoc";
import { useReducedMotion } from "../utils/motion";
import Reveal from "./Reveal";

const EarthCanvas = lazy(() => import("./canvas/Earth"));
const StarsCanvas = lazy(() => import("./canvas/Stars"));
const email = "nguyenvoxuandaikk113@gmail.com";
const linkedin = "https://www.linkedin.com/in/đài-nguyễn-682185210";
const contacts = [
  { label: "Email", value: email, href: `mailto:${email}` },
  { label: "LinkedIn", value: linkedin, text: "Đài Nguyễn", href: linkedin },
  { label: "Zalo", value: "0868325521" },
];

function writeClipboard(value) {
  if (navigator.clipboard) return navigator.clipboard.writeText(value);

  const input = document.createElement("textarea");
  const focused = document.activeElement;
  input.value = value;
  input.readOnly = true;
  input.className = "fixed left-0 top-0 opacity-0";
  document.body.append(input);
  input.select();
  try {
    if (!document.execCommand("copy")) throw new Error("Clipboard unavailable");
  } finally {
    input.remove();
    focused?.focus({ preventScroll: true });
  }
}

const Contact = () => {
  const visualRef = useRef(null);
  const request = useRef(0);
  const nearViewport = useInView(visualRef, { margin: "300px", once: true });
  const visible = useInView(visualRef);
  const reducedMotion = useReducedMotion();
  const [feedback, setFeedback] = useState(null);
  const loadCanvas = nearViewport && !reducedMotion;
  const staticGlobe = <div className="static-earth" data-textured={nearViewport} />;

  useEffect(() => {
    if (!feedback) return;
    const timeout = window.setTimeout(() => setFeedback(null), 2600);
    return () => window.clearTimeout(timeout);
  }, [feedback]);

  const copy = async ({ label, value }) => {
    const id = ++request.current;
    try {
      await writeClipboard(value);
      if (id === request.current) setFeedback({ label, copied: true });
    } catch {
      if (id === request.current) setFeedback({ label, copied: false });
    }
  };

  return (
    <div className="contact-layout relative isolate grid items-center gap-2 overflow-hidden rounded-3xl border border-white/10 bg-black-100 lg:grid-cols-2 lg:gap-6">
      {loadCanvas && (
        <Suspense fallback={null}>
          <StarsCanvas active={visible} />
        </Suspense>
      )}
      <Reveal className="contact-details relative z-10 min-w-0 p-5 sm:p-8">
        <h2 className={styles.sectionHeadText}>Contact.</h2>
        <dl className="mt-5 pl-3 sm:pl-6 divide-y divide-white/10">
          {contacts.map(({ label, value, href, text }) => (
            <div key={label} className="contact-row py-3">
              <dt className="text-sm text-secondary">{label}</dt>
              <dd className="flex min-w-0 items-center gap-1 text-white">
                <span className="min-w-0 break-words">
                  {href ? <a href={href} className="contact-link">{text ?? value}</a> : value}
                </span>
                <button
                  type="button"
                  aria-label={`Copy ${label === "LinkedIn" ? "LinkedIn profile URL" : label}`}
                  className="-my-2.5 grid h-11 w-11 shrink-0 place-items-center rounded-lg text-violet-200 transition-colors hover:bg-white/10 hover:text-white"
                  onClick={() => copy({ label, value })}
                >
                  <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    {feedback?.label === label && feedback.copied ? (
                      <path d="m5 12 4 4L19 6" />
                    ) : (
                      <>
                        <rect x="8" y="8" width="12" height="12" rx="2" />
                        <path d="M16 4H6a2 2 0 0 0-2 2v10" />
                      </>
                    )}
                  </svg>
                </button>
              </dd>
            </div>
          ))}
        </dl>
        <p role="status" className={feedback && !feedback.copied ? "mt-2 text-sm text-rose-300" : "sr-only"}>
          {feedback && (feedback.copied ? `${feedback.label} copied to clipboard.` : `Could not copy ${feedback.label}. Copy the text or link manually.`)}
        </p>
        <a href={cvPdf} download="NguyenVoXuanDai_AI_Engineer-10Dec2026.pdf" className="primary-action mt-5">
          Download CV (PDF)
        </a>
      </Reveal>
      <div ref={visualRef} aria-hidden="true" className="contact-visual pointer-events-none relative grid place-items-center">
        {loadCanvas ? (
          <Suspense fallback={staticGlobe}>
            <EarthCanvas active={visible} />
          </Suspense>
        ) : (
          staticGlobe
        )}
      </div>
    </div>
  );
};

export default SectionWrapper(Contact, "contact");
