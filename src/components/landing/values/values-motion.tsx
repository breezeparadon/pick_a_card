"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

import { blurIn, revealEase } from "../reveal";

const transition = { duration: 0.65, ease: revealEase };
const card = {
  hidden: { ...blurIn.hidden, y: 40, opacity: 0 },
  visible: { ...blurIn.visible, y: 0, opacity: 1 },
};
const iconMotion = { hidden: { scale: 0.8, rotate: -6 }, visible: { scale: 1, rotate: 0 } };

export function ValuesHairline() {
  return (
    <motion.div
      aria-hidden="true"
      className="absolute inset-x-0 top-0 h-px origin-left bg-candy-400 motion-reduce:transform-none! [@media(scripting:none)]:transform-none!"
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={{ once: true }}
      transition={transition}
    />
  );
}

export function ValueCard({ index, icon, children }: { index: number; icon: ReactNode; children: ReactNode }) {
  const entrance = { ...transition, delay: index * 0.12 };

  return (
    <motion.li
      className="group max-md:rounded-[8px] max-md:border max-md:border-violet-300/20 max-md:bg-night-800/80 max-md:p-3 max-md:last:col-span-2 max-md:last:grid max-md:last:grid-cols-[2.5rem_minmax(0,1fr)] max-md:last:items-center max-md:last:gap-3 motion-reduce:transform-none! motion-reduce:opacity-100! motion-reduce:filter-none! md:block [@media(scripting:none)]:transform-none! [@media(scripting:none)]:opacity-100! [@media(scripting:none)]:filter-none!"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={card}
      transition={entrance}
    >
      <motion.div
        className="w-fit text-candy-400 max-md:mb-2 max-md:grid max-md:size-10 max-md:place-items-center max-md:rounded-full max-md:bg-violet-500/15 max-md:bg-moon-glow max-md:[&>svg]:size-6 max-md:group-last:mb-0 motion-reduce:transform-none! md:mb-4 [@media(scripting:none)]:transform-none!"
        variants={iconMotion}
        transition={entrance}
      >
        {icon}
      </motion.div>
      <div>{children}</div>
    </motion.li>
  );
}
