"use client";

import { motion, AnimatePresence } from "framer-motion";

interface LoaderProps {
  visible: boolean;
}

export default function Loader({ visible }: LoaderProps) {
  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{
            opacity: 0,
            transition: {
              duration: 0.7,
              ease: [0.22, 1, 0.36, 1],
            },
          }}
          className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#07101b]"
        >
          <motion.div
            initial={{
              opacity: 0,
              y: 20,
              scale: 0.96,
            }}
            animate={{
              opacity: 1,
              y: 0,
              scale: 1,
            }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="text-center"
          >
            <motion.h1
              animate={{
                letterSpacing: ["0.05em", "0.18em", "0.05em"],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="text-7xl font-semibold tracking-[0.05em] text-white"
            >
              УСС.
            </motion.h1>

            <motion.div
              initial={{
                width: 0,
              }}
              animate={{
                width: 110,
              }}
              transition={{
                delay: 0.35,
                duration: 0.7,
              }}
              className="mx-auto mt-8 h-[2px] bg-[#f36f21]"
            />

            <motion.p
              initial={{
                opacity: 0,
                y: 10,
              }}
              animate={{
                opacity: 1,
                y: 0,
              }}
              transition={{
                delay: 0.55,
                duration: 0.6,
              }}
              className="mt-8 text-sm uppercase tracking-[0.35em] text-white/45"
            >
              Инженерные решения
              <br />
              для промышленности
            </motion.p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}