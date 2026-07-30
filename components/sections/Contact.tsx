"use client";

import { motion } from "framer-motion";

const contactItems = [
  {
    label: "Телефон",
    value: "+7 (3519) 24-16-98",
    href: "tel:+73519241698",
  },
  {
    label: "Email",
    value: "info@uss-mgn.ru",
    href: "mailto:info@uss-mgn.ru",
  },
  {
    label: "Адрес",
    value:
      "Челябинская область, г. Магнитогорск, ул. 9 Мая, д. 7, к. 1",
  },
  {
    label: "Режим работы",
    value: "Пн–Пт: 08:00–17:00",
  },
];

export default function Contact() {
  return (
    <section
      id="contacts"
      className="overflow-hidden bg-[#F8FAFC] py-24 sm:py-32"
    >
      <div className="mx-auto grid max-w-7xl gap-16 px-6 sm:px-8 lg:grid-cols-2 lg:gap-20">
        {/* Левая часть */}
        <motion.div
          initial={{
            opacity: 0,
            x: -45,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <p className="mb-6 text-sm uppercase tracking-[0.4em] text-orange-500">
            Контакты
          </p>

          <h2 className="text-4xl font-semibold leading-tight tracking-[-0.03em] text-[#111827] sm:text-5xl lg:text-6xl">
            Готовы обсудить
            <br />
            ваш проект?
          </h2>

          <p className="mt-8 max-w-xl text-lg leading-8 text-slate-600 sm:mt-10">
            Свяжитесь с нами любым удобным способом. Мы готовы обсудить
            строительство, проектирование, промышленный монтаж или демонтаж
            объектов любой сложности.
          </p>

          <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:mt-16">
            {contactItems.map((item, index) => (
              <motion.div
                key={item.label}
                initial={{
                  opacity: 0,
                  y: 20,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  delay: 0.12 + index * 0.1,
                  duration: 0.6,
                }}
                className="border-t border-slate-200 pt-5"
              >
                <p className="text-xs uppercase tracking-[0.25em] text-slate-500">
                  {item.label}
                </p>

                {item.href ? (
                  <a
                    href={item.href}
                    className="mt-3 inline-block text-xl font-semibold leading-8 text-[#111827] transition-colors duration-300 hover:text-orange-500"
                  >
                    {item.value}
                  </a>
                ) : (
                  <p className="mt-3 text-lg leading-8 text-[#111827]">
                    {item.value}
                  </p>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Форма */}
        <motion.div
          initial={{
            opacity: 0,
            x: 45,
          }}
          whileInView={{
            opacity: 1,
            x: 0,
          }}
          viewport={{
            once: true,
            amount: 0.2,
          }}
          transition={{
            duration: 0.9,
            delay: 0.1,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="relative"
        >
          {/* Декоративное свечение */}
          <div className="absolute -inset-8 rounded-[48px] bg-orange-500/[0.07] blur-3xl" />

          <form
            className="relative rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_35px_90px_rgba(15,23,42,0.12)] sm:p-10"
            onSubmit={(event) => event.preventDefault()}
          >
            <div className="mb-9">
              <p className="text-sm font-medium uppercase tracking-[0.25em] text-orange-500">
                Новый проект
              </p>

              <h3 className="mt-4 text-3xl font-semibold tracking-[-0.025em] text-[#111827]">
                Отправить заявку
              </h3>

              <p className="mt-3 leading-7 text-slate-500">
                Оставьте контактные данные и кратко опишите задачу.
              </p>
            </div>

            <div className="space-y-5">
              <div>
                <label
                  htmlFor="contact-name"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Ваше имя
                </label>

                <input
                  id="contact-name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Как к вам обращаться?"
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5 text-[#111827] outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                />
              </div>

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-phone"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Телефон
                  </label>

                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    autoComplete="tel"
                    required
                    placeholder="+7"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5 text-[#111827] outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block text-sm font-medium text-slate-700"
                  >
                    Email
                  </label>

                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    placeholder="name@company.ru"
                    className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5 text-[#111827] outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  О проекте
                </label>

                <textarea
                  id="contact-message"
                  name="message"
                  rows={6}
                  required
                  placeholder="Кратко расскажите о проекте, сроках и необходимых работах..."
                  className="w-full resize-none rounded-2xl border border-slate-200 bg-slate-50 px-6 py-5 text-[#111827] outline-none transition-all duration-300 placeholder:text-slate-400 hover:border-slate-300 focus:border-orange-500 focus:bg-white focus:ring-4 focus:ring-orange-500/10"
                />
              </div>

              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-5 rounded-2xl bg-orange-500 px-7 py-5 text-lg font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-[0_20px_45px_rgba(249,115,22,0.3)] active:translate-y-0"
              >
                Отправить заявку

                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  →
                </span>
              </button>

              <p className="text-center text-sm leading-6 text-slate-500">
                Нажимая кнопку, вы соглашаетесь на обработку персональных
                данных.
              </p>

              <div className="flex items-center justify-center gap-2 text-center text-sm text-slate-500">
                <span className="h-2 w-2 rounded-full bg-green-500" />

                Среднее время ответа —
                <span className="font-semibold text-orange-500">
                  менее 1 часа
                </span>
              </div>
            </div>
          </form>
        </motion.div>
      </div>
    </section>
  );
}