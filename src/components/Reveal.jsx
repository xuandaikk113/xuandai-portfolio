import { motion } from "framer-motion";
import { useReducedMotion } from "../utils/motion";

const viewport = { once: true, amount: "some" };
const variants = {
  hidden: { opacity: 0, y: 16 },
  instant: { opacity: 1, y: 0, transition: { duration: 0 } },
  visible: (index) => ({
    opacity: 1,
    y: 0,
    transition: {
      type: "tween",
      ease: "easeOut",
      duration: 0.46,
      delay: (index % 3) * 0.06,
    },
  }),
};

export default function Reveal({ as = "div", index = 0, ...props }) {
  const reducedMotion = useReducedMotion();
  const Element = motion[as];

  return (
    <Element
      variants={variants}
      custom={index}
      initial={reducedMotion ? false : "hidden"}
      animate={reducedMotion ? "instant" : undefined}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={viewport}
      {...props}
    />
  );
}
