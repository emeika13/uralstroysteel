"use client";

import Link from "next/link";
import { motion, useScroll, useTransform } from "framer-motion";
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
    ["0%", "12%"],
  );

  const contentY = useTransform(
    scrollYProgress,
    [0, 1],
    ["0px", "70px"],
  );

  const contentOpacity = useTransform(
    scrollYProgress,
    [0, 0.75],
    [1, 0],
  );

  return (
    <section
      ref={sectionRef}
      className="relative min-h-[720px] overflow-hidden bg-[#07101b] text-white sm:min-h-[780px] lg:min-h-screen"
    >
      {/* Фоновое изображение */}
      <motion.div
        initial={{ scale: 1.06 }}
        animate={{ scale: 1 }}
        transition={{
          duration: 2.2,
          ease: [0.22, 1, 0.36, 1],
        }}
        style={{
          y: backgroundY,
          backgroundImage: "url('/hero-industrial.png')",
        }}
        className="absolute -inset-y-[10%] inset-x-0 bg-cover bg-[76%_center] will-change-transform sm:bg-[72%_center] lg:-inset-y-[16%] lg:bg-[center_45%]"
      />

      {/* Общая тонировка */}
      <div className="absolute inset-0 bg-[#07101b]/15" />

      {/* Затемнение слева */}
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#07101b_0%,rgba(7,16,27,0.96)_24%,rgba(7,16,27,0.78)_48%,rgba(7,16,27,0.3)_72%,rgba(7,16,27,0.08)_100%)] lg:bg-[linear-gradient(90deg,#07101b_0%,rgba(7,16,27,0.95)_25%,rgba(7,16,27,0.68)_48%,rgba(7,16,27,0.08)_78%,transparent_100%)]" />

      {/* Затемнение снизу */}
      <div className="absolute inset-0 bg-[linear-gradient(0deg,rgba(7,16,27,0.68)_0%,transparent_48%)]" />

      {/* Инженерная сетка */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:72px_72px] lg:bg-[size:96px_96px]" />

      {/* Основное содержимое */}
      <motion.div
        style={{
          y: contentY,
          opacity: contentOpacity,
        }}
        className="relative mx-auto flex min-h-[720px] w-full max-w-[1540px] items-center px-5 pb-10 pt-28 sm:min-h-[780px] sm:px-7 sm:pt-36 lg:min-h-screen lg:px-16 lg:pb-20 lg:pt-40"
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
          className="w-full max-w-[620px] lg:max-w-[920px]"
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
            className="mb-7 flex items-start gap-4 sm:mb-8 sm:items-center sm:gap-5"
          >
            <span className="mt-[10px] h-px w-12 shrink-0 bg-[#f36f21] sm:mt-0 sm:w-14" />

            <span className="max-w-[250px] text-xs uppercase leading-6 tracking-[0.24em] text-white/60 sm:max-w-none sm:text-sm sm:tracking-[0.28em]">
              Промышленное строительство
            </span>
          </motion.div>

          <h1 className="max-w-full text-[clamp(38px,10vw,52px)] font-medium leading-[1.02] tracking-[-0.04em] sm:text-6xl lg:text-[80px]">
            Инженерные решения

            <span className="mt-2 block max-w-full text-[#a8b2c2]">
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
            className="mt-6 max-w-[420px] text-base leading-8 text-white/70 lg:mt-8 lg:max-w-[660px] lg:text-xl"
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
            className="mt-9 flex w-full max-w-[390px] flex-col gap-4 sm:w-auto sm:max-w-none sm:flex-row"
          >
            <Link
              href="#services"
              className="group flex w-full items-center justify-between rounded-2xl bg-[#f36f21] px-6 py-5 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-[#ff7b2b] hover:shadow-[0_20px_45px_rgba(243,111,33,0.35)] sm:w-auto sm:gap-7 sm:px-8"
            >
              Наши компетенции

              <span className="transition-transform duration-300 group-hover:translate-x-1">
                →
              </span>
            </Link>

            <Link
              href="#about"
              className="group flex w-full items-center justify-between rounded-2xl border border-white/25 bg-white/[0.03] px-6 py-5 font-medium text-white backdrop-blur-sm transition-all duration-300 hover:-translate-y-1 hover:border-white/50 hover:bg-white/[0.07] sm:w-auto sm:gap-7 sm:px-8"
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