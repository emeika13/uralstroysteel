"use client";

import Link from "next/link";
import { motion } from "framer-motion";

export default function About() {
  return (
    <section className="overflow-hidden bg-[#0b1320] py-32 text-white">
      <div className="mx-auto max-w-7xl px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          {/* Текстовая часть */}
          <motion.div
            initial={{ opacity: 0, x: -45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.8,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            <p className="mb-6 text-sm uppercase tracking-[0.4em] text-orange-500">
              О компании
            </p>

            <h2 className="mb-8 text-4xl font-semibold leading-tight sm:text-5xl lg:text-6xl">
              17 лет создаём
              <br />
              промышленные объекты,
              <br />
              которыми гордимся.
            </h2>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{
                delay: 0.15,
                duration: 0.65,
              }}
              className="mb-8 text-lg leading-9 text-gray-400"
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
              className="mb-12 text-lg leading-9 text-gray-400"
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
                className="group inline-flex items-center gap-6 rounded-2xl bg-orange-500 px-8 py-5 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-[0_20px_45px_rgba(249,115,22,0.28)]"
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
            initial={{ opacity: 0, x: 45 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{
              duration: 0.9,
              delay: 0.1,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="relative"
          >
            {/* Декоративное свечение */}
            <div className="absolute -inset-8 rounded-[40px] bg-orange-500/10 blur-3xl" />

            <div className="group relative overflow-hidden rounded-3xl shadow-[0_35px_80px_rgba(0,0,0,0.4)]">
              <img
                src="/about.png"
                alt="Команда компании УралСтройСталь"
                className="h-full min-h-[480px] w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />

              {/* Затемнение снизу */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#07101b]/55 via-transparent to-transparent" />

              {/* Подпись на изображении */}
              <div className="absolute bottom-0 left-0 right-0 p-7">
                <div className="border-l-2 border-orange-500 pl-5">
                  <p className="text-sm uppercase tracking-[0.22em] text-white/55">
                    С 2009 года
                  </p>

                  <p className="mt-2 text-xl font-medium text-white">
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