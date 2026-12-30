import { motion } from "framer-motion";
import { useReducedMotion } from "../utils/motion";

const viewport = { once: true, amount: 0.12 };
const replayViewport = { once: false, amount: "some" };
const variants = {
  hidden: ({ fromLeft }) => ({ opacity: 0, x: fromLeft ? -52 : 0, y: fromLeft ? 0 : 24 }),
  instant: { opacity: 1, x: 0, y: 0, transition: { duration: 0 } },
  visible: ({ delay, fromLeft, grouped }) => ({
    opacity: 1,
    x: 0,
    y: 0,
    transition: {
      type: "tween",
      ease: "easeOut",
      duration: fromLeft ? 0.68 : 0.58,
      ...(grouped ? {} : { delay }),
    },
  }),
};

export default function Reveal({ as = "div", delay = 0, replay = false, fromLeft = false, grouped = false, ...props }) {
  const reducedMotion = useReducedMotion();
  const Element = motion[as];

  return (
    <Element
      variants={variants}
      custom={{ delay, fromLeft, grouped }}
      initial={reducedMotion ? false : grouped ? undefined : "hidden"}
      animate={reducedMotion ? "instant" : undefined}
      whileInView={reducedMotion || grouped ? undefined : "visible"}
      viewport={replay ? replayViewport : viewport}
      {...props}
    />
  );
}
