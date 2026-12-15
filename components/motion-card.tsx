"use client";

import { motion } from "motion/react";

export function MotionCard({ children, className }: { children: React.ReactNode; className: string }) {
  return <motion.article className={className} whileHover={{ y: -2 }} transition={{ duration: 0.16 }}>{children}</motion.article>;
}
