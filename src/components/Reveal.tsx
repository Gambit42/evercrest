"use client";

import { motion, useReducedMotion, type Variants } from "motion/react";
import type { CSSProperties, ReactNode } from "react";

/* Scroll-triggered reveal kit.
   Elements rise + fade as they enter the viewport, once. Matches the
   page-load `.reveal` easing so on-load and on-scroll motion feel of a piece. */

const EASE = [0.22, 1, 0.36, 1] as const;
const DISTANCE = 26;

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** seconds to wait before animating in */
  delay?: number;
  /** px to travel on the y axis */
  y?: number;
  /** seconds the motion runs */
  duration?: number;
};

/** Single element that rises + fades in when scrolled into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = DISTANCE,
  duration = 0.7,
}: RevealProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      initial={reduce ? false : { opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ---- Staggered group: parent orchestrates, children inherit timing ---- */

const containerVariants = (stagger: number, delayChildren: number): Variants => ({
  hidden: {},
  show: {
    transition: { staggerChildren: stagger, delayChildren },
  },
});

const itemVariants = (y: number): Variants => ({
  hidden: { opacity: 0, y },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, ease: EASE },
  },
});

type GroupProps = {
  children: ReactNode;
  className?: string;
  /** seconds between each child */
  stagger?: number;
  /** seconds before the first child animates */
  delay?: number;
};

/** Wraps a set of <RevealItem> children and reveals them one after another. */
export function RevealGroup({
  children,
  className,
  stagger = 0.12,
  delay = 0,
}: GroupProps) {
  const reduce = useReducedMotion();

  return (
    <motion.div
      className={className}
      variants={containerVariants(stagger, delay)}
      initial={reduce ? false : "hidden"}
      whileInView="show"
      viewport={{ once: true, margin: "0px 0px -12% 0px" }}
    >
      {children}
    </motion.div>
  );
}

type ItemProps = {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  y?: number;
};

/** A child of <RevealGroup>. Inherits the group's stagger timing. */
export function RevealItem({ children, className, style, y = DISTANCE }: ItemProps) {
  return (
    <motion.div className={className} style={style} variants={itemVariants(y)}>
      {children}
    </motion.div>
  );
}
