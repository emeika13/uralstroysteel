"use client";

import Link from "next/link";
import {
  motion,
  useScroll,
  useTransform,
} from "framer-motion";
import { useRef } from "react";

export default function Hero() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  const backgroundY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0%", "18%"],
  );

  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0px", "90px"],
  );

  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.75],
    [1, 0],
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-screen overflow-hidden bg-[#07101b] text-white"
    >
      {/* Фоновое изображение с параллаксом */}
      <motion.div
        initial={{ scale: 1.08 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 2.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          y: backgroundY,
          backgroundImage: "url('/hero-industrial.png')",
        }}
        className="absolute -inset-y-[18%] inset-x-0 bg-cover bg-[center_45%] will-change-transform"
      />

      {/* Затемнение фотографии */}
      <div className="absolute inset-0 bg-[#07101b]/10" />

      {/* Затемнение слева */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#07101b_0%,rgba(7,16,27,0.95)_25%,rgba(7,16,27,0.68)_48%,rgba(7,16,27,0.08)_78%,transparent_100%)]" />

      {/* Затемнение снизу */}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(7,16,27,0.55)_0%,transparent_45%)]" />

      {/* Инженерная сетка */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:96px_96px]" />

      {/* Основное содержимое */}
      <motion.div
        style={{
          y: contentY,
          opacity: contentOpacity,
        }}
        className="relative mx-auto flex min-h-screen w-full max-w-[1540px] items-center px-7 pb-20 pt-40 lg:px-16"
      >
        <motion.div
          initial={{
            opacity: 0,
            y: 45,
          }}
          animate={{
            opacity: 1,
            y: 0,
          }}
          transition={{
            duration: 0.9,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="max-w-[920px]"
        >
          <motion.div
            initial={{
              opacity: 0,
              x: -25,
            }}
            animate={{
              opacity: 1,
              x: 0,
            }}
            transition={{
              delay: 0.15,
              duration: 0.7,
            }}
            className="mb-8 flex items-center gap-5"
          >
            <span className="h-px w-14 bg-[#f36f21]" />

            <span className="text-sm uppercase tracking-[0.28em] text-white/60">
              Промышленное строительство
            </span>
          </motion.div>

          <h1 className="text-5xl font-medium leading-[1.04] tracking-[-0.045em] sm:text-6xl lg:text-[80px]">
            Инженерные решения

            <span className="mt-2 block text-[#a8b2c2]">
              для промышленности
            </span>
          </h1>

          <motion.p
            initial={{
              opacity: 0,
              y: 20,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.25,
              duration: 0.7,
            }}
            className="mt-8 max-w-[660px] text-lg leading-8 text-white/65 lg:text-xl"
          >
            Проектирование, строительство, монтаж и демонтаж промышленных
            объектов. Работаем точно, последовательно и ответственно.
          </motion.p>

          <motion.div
            initial={{
              opacity: 0,
              y: 25,
            }}
            animate={{
              opacity: 1,
              y: 0,
            }}
            transition={{
              delay: 0.4,
              duration: 0.7,
            }}
            className="mt-10 flex flex-wrap gap-5"
          >
            <Link
              href="#services"
              className="group flex items-center gap-7 rounded-2xl bg-[#f36f21] px-8 py-5 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff7b2b] hover:shadow-[0_20px_45px_rgba(243,111,33,0.35)]"
            >
              Наши компетенции

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="#about"
              className="group flex items-center gap-7 rounded-2xl border border-white/25 bg-white/[0.03] px-8 py-5 font-medium text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-white/[0.07]"
            >
              О компании

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>
          </motion.div>
        </motion.div>
      </motion.div>

      {/* Индикатор прокрутки */}
      <motion.a
        href="#about"
        initial={{
          opacity: 0,
          y: 15,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          delay: 1,
          duration: 0.7,
        }}
        className="absolute bottom-8 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-xs uppercase tracking-[0.25em] text-white/40 lg:flex"
      >
        Листайте вниз

        <span className="relative h-14 w-px overflow-hidden bg-white/15">
          <motion.span
            animate={{
              y: ["-100%", "140%"],
            }}
            transition={{
              duration: 1.8,
              repeat: Infinity,
              ease: "easeInOut",
            }}
            className="absolute left-0 top-0 h-7 w-px bg-[#f36f21]"
          />
        </span>
      </motion.a>
    </section>
  );
}