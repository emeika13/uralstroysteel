"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="overflow-hidden bg-[#0b1320] py-20 text-white sm:py-24 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          {/* Текстовая часть */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="min-w-0"
          >
            <p className="mb-5 text-xs uppercase tracking-[0.3em] text-orange-500 sm:mb-6 sm:text-sm sm:tracking-[0.4em]">
              О компании
            </p>

            <h2 className="mb-7 max-w-full text-[clamp(38px,10vw,54px)] font-semibold leading-[1.04] tracking-[-0.035em] sm:mb-8 sm:text-5xl lg:text-6xl">
              17 лет создаём
              <span className="mt-2 block">
                промышленные объекты,
              </span>
              <span className="mt-2 block">
                которыми гордимся.
              </span>
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.15,
                duration: 0.65,
              }}
              className="mb-7 max-w-xl text-base leading-8 text-gray-400 sm:mb-8 sm:text-lg sm:leading-9"
            >
              ООО «УралСтройСталь» — инженерно-строительная компания,
              выполняющая полный комплекс строительно-монтажных, проектных и
              демонтажных работ для крупных промышленных предприятий.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.25,
                duration: 0.65,
              }}
              className="mb-10 max-w-xl text-base leading-8 text-gray-400 sm:mb-12 sm:text-lg sm:leading-9"
            >
              За годы работы компания успешно реализовала более 100 объектов и
              является генеральным подрядчиком ПАО «ММК», принимая участие в
              строительстве современных производственных комплексов.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.35,
                duration: 0.65,
              }}
            >
              <Link
                href="#contacts"
                className="group flex w-full max-w-[390px] items-center justify-between rounded-2xl bg-orange-500 px-6 py-5 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-[0_20px_45px_rgba(249,115,22,0.28)] sm:inline-flex sm:w-auto sm:max-w-none sm:gap-6 sm:px-8"
              >
                Подробнее о компании

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </Link>
            </motion.div>
          </motion.div>

          {/* Фотография */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative min-w-0"
          >
            <div className="absolute -inset-5 rounded-[32px] bg-orange-500/10 blur-3xl sm:-inset-8 sm:rounded-[40px]" />

            <div className="group relative overflow-hidden rounded-[28px] shadow-[0_30px_70px_rgba(0,0,0,0.38)] sm:rounded-3xl">
              <img
                src="/about.png"
                alt="Команда компании УралСтройСталь"
                className="h-[430px] w-full object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105 sm:h-[520px] lg:min-h-[480px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#07101b]/70 via-[#07101b]/10 to-transparent" />

              <div className="absolute bottom-0 left-0 right-0 p-5 sm:p-7">
                <div className="border-l-2 border-orange-500 pl-4 sm:pl-5">
                  <p className="text-xs uppercase tracking-[0.2em] text-white/55 sm:text-sm sm:tracking-[0.22em]">
                    С 2009 года
                  </p>

                  <p className="mt-2 text-lg font-medium leading-snug text-white sm:text-xl">
                    Строим для промышленности
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}