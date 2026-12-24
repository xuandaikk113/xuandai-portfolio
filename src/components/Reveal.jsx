import { motion } from "framer-motion";
import { useReducedMotion } from "../utils/motion";

const viewport = { once: true, amount: 0.12 };
const replayViewport = { once: false, amount: "some" };
const variants = {
  hidden: ({ fromLeft }) => ({ opacity: 0, x: fromLeft ? -52 : 0, y: fromLeft ? 0 : 24 }),
  instant: { opacity: 1, x: 0, y: 0, transition: { duration: 0 } },
  visible: ({ index, fromLeft }) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      type: "tween",
      ease: "easeOut",
      duration: fromLeft ? 0.68 : 0.58,
      delay: fromLeft ? index * 0.11 : (index % 3) * 0.07,
    },
  }),
};

export default function Reveal({ as = "div", index = 0, fromLeft = false, replay = false, ...props }) {
  const reducedMotion = useReducedMotion();
  const Element = motion[as];

  return (
    <Element
      variants={variants}
      custom={{ index, fromLeft }}
      initial={reducedMotion ? false : "hidden"}
      animate={reducedMotion ? "instant" : undefined}
      whileInView={reducedMotion ? undefined : "visible"}
      viewport={replay ? replayViewport : viewport}
      {...props}
    />
  );
}
