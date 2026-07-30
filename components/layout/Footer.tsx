"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";

const navigation = [
  { name: "Компания", href: "#about" },
  { name: "Компетенции", href: "#services" },
  { name: "Проекты", href: "#projects" },
  { name: "Контакты", href: "#contacts" },
];

export default function Footer() {
  return (
    <footer className="overflow-hidden bg-[#08111f] text-white">
      <div className="mx-auto max-w-7xl px-6 pb-10 pt-20 sm:px-8">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="grid gap-14 border-b border-white/10 pb-16 lg:grid-cols-[1.3fr_0.7fr_0.9fr]"
        >
          {/* Логотип и описание */}
          <div>
            <Link
              href="/"
              className="group inline-flex items-center gap-5"
              aria-label="Перейти на главную страницу"
            >
              <Image
                src="/logo--new.png"
                alt="Логотип УралСтройСталь"
                width={240}
                height={120}
                className="h-[58px] w-auto object-contain transition-transform duration-500 group-hover:scale-[1.03]"
              />

              <div className="border-l border-white/15 pl-5">
                <p className="text-xl font-semibold transition-colors duration-300 group-hover:text-orange-500">
                  УралСтройСталь
                </p>

                <p className="mt-1 text-sm text-white/50">
                  Инженерно-строительная компания
                </p>
              </div>
            </Link>

            <p className="mt-8 max-w-md text-base leading-7 text-white/55">
              Проектирование, строительство, монтаж и демонтаж промышленных
              объектов. Генеральный подрядчик ПАО «ММК».
            </p>

            <div className="mt-8 flex items-center gap-3 text-sm text-white/45">
              <span className="h-2 w-2 rounded-full bg-orange-500" />
              Работаем с 2009 года
            </div>
          </div>

          {/* Навигация */}
          <div>
            <p className="mb-6 text-sm uppercase tracking-[0.3em] text-orange-500">
              Навигация
            </p>

            <nav className="flex flex-col items-start gap-4">
              {navigation.map((item, index) => (
                <motion.div
                  key={item.name}
                  initial={{ opacity: 0, x: -15 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    delay: 0.08 + index * 0.08,
                    duration: 0.45,
                  }}
                >
                  <Link
                    href={item.href}
                    className="group relative inline-flex items-center gap-3 text-white/65 transition-colors duration-300 hover:text-white"
                  >
                    <span className="h-px w-0 bg-orange-500 transition-all duration-300 group-hover:w-5" />
                    {item.name}
                  </Link>
                </motion.div>
              ))}
            </nav>
          </div>

          {/* Контакты */}
          <div>
            <p className="mb-6 text-sm uppercase tracking-[0.3em] text-orange-500">
              Контакты
            </p>

            <div className="space-y-6">
              <div>
                <p className="text-sm text-white/40">Телефон</p>

                <a
                  href="tel:+73519241698"
                  className="mt-1 inline-block text-lg font-medium transition-colors duration-300 hover:text-orange-500"
                >
                  +7 (3519) 24-16-98
                </a>
              </div>

              <div>
                <p className="text-sm text-white/40">Email</p>

                <a
                  href="mailto:info@uss-mgn.ru"
                  className="mt-1 inline-block text-lg font-medium transition-colors duration-300 hover:text-orange-500"
                >
                  info@uss-mgn.ru
                </a>
              </div>

              <div>
                <p className="text-sm text-white/40">Адрес</p>

                <p className="mt-1 max-w-xs text-lg font-medium leading-7 text-white/90">
                  г. Магнитогорск, ул. 9 Мая, д. 7, к. 1
                </p>
              </div>

              <div>
                <p className="text-sm text-white/40">Режим работы</p>

                <p className="mt-1 text-lg font-medium text-white/90">
                  Пн–Пт: 08:00–17:00
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Нижняя строка */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{
            delay: 0.25,
            duration: 0.7,
          }}
          className="flex flex-col gap-5 pt-8 text-sm text-white/40 sm:flex-row sm:items-center sm:justify-between"
        >
          <p>© 2026 ООО «УралСтройСталь». Все права защищены.</p>

          <div className="flex flex-col gap-3 sm:flex-row sm:gap-6">
            <Link
              href="/privacy"
              className="transition-colors duration-300 hover:text-white"
            >
              Политика конфиденциальности
            </Link>

            <Link
              href="/personal-data"
              className="transition-colors duration-300 hover:text-white"
            >
              Обработка персональных данных
            </Link>
          </div>
        </motion.div>
      </div>
    </footer>
  );
}