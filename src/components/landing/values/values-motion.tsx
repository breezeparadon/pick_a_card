"use client";

import { motion } from "motion/react";
import type { ReactNode } from "react";

const transition = { duration: 0.65, ease: [0.16, 1, 0.3, 1] as const };
const card = { hidden: { y: 40, opacity: 0 }, visible: { y: 0, opacity: 1 } };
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
      className="grid grid-cols-[2rem_minmax(0,1fr)] items-start gap-4 motion-reduce:transform-none! motion-reduce:opacity-100! md:block [@media(scripting:none)]:transform-none! [@media(scripting:none)]:opacity-100!"
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      variants={card}
      transition={entrance}
    >
      <motion.div
        className="w-fit text-candy-400 motion-reduce:transform-none! md:mb-4 [@media(scripting:none)]:transform-none!"
        variants={iconMotion}
        transition={entrance}
      >
        {icon}
      </motion.div>
      <div>{children}</div>
    </motion.li>
  );
}
