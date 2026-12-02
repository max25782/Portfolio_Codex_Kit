'use client';

import { LazyMotion, domAnimation, MotionConfig } from 'motion/react';
import * as motion from 'motion/react-m';
import type { ReactNode } from 'react';

export function MotionPanel({ children }: { children: ReactNode }) {
  return <LazyMotion features={domAnimation} strict>
    <MotionConfig reducedMotion="user">
      <motion.div initial={false} whileHover={{ y: -3 }} transition={{ duration: 0.18 }}>{children}</motion.div>
    </MotionConfig>
  </LazyMotion>;
}
