import Link from "next/link";

const sections = [
  {
    id: "general",
    shortTitle: "Общие положения",
    title: "1. Общие положения",
    paragraphs: [
      "Настоящая Политика конфиденциальности определяет порядок обработки и защиты персональных данных пользователей сайта ООО «УралСтройСталь».",
      "Используя сайт и отправляя информацию через формы обратной связи, пользователь подтверждает согласие с условиями настоящей Политики.",
    ],
  },
  {
    id: "data",
    shortTitle: "Какие данные мы обрабатываем",
    title: "2. Какие данные мы обрабатываем",
    paragraphs: [
      "Компания может обрабатывать имя пользователя, номер телефона, адрес электронной почты, содержание обращения и иные сведения, добровольно указанные пользователем в форме обратной связи.",
      "Также могут автоматически обрабатываться технические сведения, включая IP-адрес, тип браузера, данные о посещённых страницах и файлы cookie.",
    ],
  },
  {
    id: "purposes",
    shortTitle: "Цели обработки",
    title: "3. Цели обработки данных",
    paragraphs: [
      "Персональные данные используются для обработки заявок, обратной связи с пользователем, подготовки коммерческих предложений и предоставления информации об услугах компании.",
      "Данные также могут использоваться для улучшения работы сайта, анализа обращений и обеспечения безопасности информационных систем.",
    ],
  },
  {
    id: "transfer",
    shortTitle: "Передача данных",
    title: "4. Передача персональных данных",
    paragraphs: [
      "Компания не передаёт персональные данные третьим лицам, за исключением случаев, предусмотренных законодательством Российской Федерации, либо когда передача необходима для исполнения обращения пользователя.",
      "При привлечении подрядчиков компания принимает разумные меры для обеспечения конфиденциальности и безопасности данных.",
    ],
  },
  {
    id: "storage",
    shortTitle: "Хранение и защита",
    title: "5. Хранение и защита данных",
    paragraphs: [
      "Персональные данные хранятся в течение срока, необходимого для достижения целей их обработки, либо в течение срока, установленного законодательством.",
      "Компания применяет организационные и технические меры для защиты данных от неправомерного доступа, изменения, блокирования, копирования и распространения.",
    ],
  },
  {
    id: "rights",
    shortTitle: "Права пользователя",
    title: "6. Права пользователя",
    paragraphs: [
      "Пользователь вправе запросить информацию об обработке своих персональных данных, потребовать их уточнения, ограничения обработки или удаления.",
      "Для реализации своих прав пользователь может направить обращение на электронную почту info@uss-mgn.ru.",
    ],
  },
  {
    id: "cookies",
    shortTitle: "Файлы cookie",
    title: "7. Использование файлов cookie",
    paragraphs: [
      "Сайт может использовать файлы cookie для корректной работы, сохранения пользовательских настроек и анализа посещаемости.",
      "Пользователь может ограничить или отключить использование cookie в настройках браузера. При этом отдельные функции сайта могут работать некорректно.",
    ],
  },
  {
    id: "changes",
    shortTitle: "Изменение Политики",
    title: "8. Изменение Политики",
    paragraphs: [
      "Компания вправе вносить изменения в настоящую Политику. Новая редакция вступает в силу с момента её публикации на сайте.",
      "Пользователям рекомендуется периодически проверять актуальную редакцию документа.",
    ],
  },
];

export default function PrivacyPage() {
  return (
    <main className="min-h-screen bg-[#07101b] text-white">
      {/* Верхняя тёмная часть */}
      <section className="relative overflow-hidden border-b border-white/10 px-6 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:pt-36">
        {/* Инженерная сетка */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:96px_96px]" />

        {/* Оранжевое свечение */}
        <div className="absolute left-1/3 top-0 h-[420px] w-[420px] rounded-full bg-orange-500/10 blur-[120px]" />

        <div className="relative mx-auto max-w-7xl">
          <Link
            href="/"
            className="group inline-flex items-center gap-3 text-sm text-white/55 transition-colors duration-300 hover:text-white"
          >
            <span className="transition-transform duration-300 group-hover:-translate-x-1">
              ←
            </span>

            Вернуться на главную
          </Link>

          <p className="mt-12 text-sm uppercase tracking-[0.4em] text-orange-500 sm:mt-14">
            Юридическая информация
          </p>

          <h1 className="mt-6 max-w-5xl text-4xl font-semibold leading-tight tracking-[-0.04em] sm:text-6xl lg:text-7xl">
            Политика
            <br />
            конфиденциальности
          </h1>

          <p className="mt-7 max-w-3xl text-base leading-8 text-white/55 sm:text-lg">
            Документ регулирует порядок обработки и защиты персональных данных
            пользователей сайта ООО «УралСтройСталь».
          </p>
        </div>
      </section>

      {/* Основная светлая часть */}
      <section className="bg-[#F8FAFC] px-6 py-10 text-[#111827] sm:px-8 sm:py-12 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start lg:gap-12">
          {/* Левая колонка */}
          <aside className="space-y-6 lg:sticky lg:top-28">
            {/* Карточка документа */}
            <div className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_20px_55px_rgba(15,23,42,0.07)]">
              <p className="text-xs uppercase tracking-[0.3em] text-orange-500">
                Документ
              </p>

              <p className="mt-4 text-xl font-semibold tracking-[-0.02em] text-slate-900">
                ООО «УралСтройСталь»
              </p>

              <div className="mt-6 space-y-5 border-t border-slate-200 pt-6 text-sm leading-6 text-slate-500">
                <div>
                  <p>Дата публикации</p>

                  <p className="mt-1 font-medium text-slate-900">
                    30 июля 2026 года
                  </p>
                </div>

                <div>
                  <p>Последнее обновление</p>

                  <p className="mt-1 font-medium text-slate-900">
                    30 июля 2026 года
                  </p>
                </div>

                <div>
                  <p>Контакт</p>

                  <a
                    href="mailto:info@uss-mgn.ru"
                    className="mt-1 inline-block font-medium text-slate-900 transition-colors duration-300 hover:text-orange-500"
                  >
                    info@uss-mgn.ru
                  </a>
                </div>
              </div>
            </div>

            {/* Содержание */}
            <nav
              aria-label="Содержание документа"
              className="rounded-[28px] border border-slate-200 bg-white p-7 shadow-[0_20px_55px_rgba(15,23,42,0.07)]"
            >
              <p className="text-xs uppercase tracking-[0.3em] text-orange-500">
                Содержание
              </p>

              <div className="mt-6 flex flex-col">
                {sections.map((section, index) => (
                  <a
                    key={section.id}
                    href={`#${section.id}`}
                    className="group flex items-start gap-4 border-b border-slate-100 py-3.5 text-sm leading-6 text-slate-500 transition-colors duration-300 last:border-b-0 hover:text-slate-950"
                  >
                    <span className="min-w-5 font-medium text-orange-500">
                      {index + 1}
                    </span>

                    <span>{section.shortTitle}</span>
                  </a>
                ))}

                <a
                  href="#contacts"
                  className="group flex items-start gap-4 pt-3.5 text-sm leading-6 text-slate-500 transition-colors duration-300 hover:text-slate-950"
                >
                  <span className="min-w-5 font-medium text-orange-500">
                    9
                  </span>

                  <span>Контактная информация</span>
                </a>
              </div>
            </nav>
          </aside>

          {/* Текст документа */}
          <article className="rounded-[32px] border border-slate-200 bg-white p-6 shadow-[0_30px_80px_rgba(15,23,42,0.07)] sm:p-10 lg:p-14">
            <div className="space-y-12">
              {sections.map((section) => (
                <section
                  id={section.id}
                  key={section.id}
                  className="scroll-mt-32"
                >
                  <h2 className="border-b border-slate-200 pb-5 text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                    {section.title}
                  </h2>

                  <div className="mt-6 space-y-5 text-base leading-8 text-slate-600 sm:text-lg">
                    {section.paragraphs.map((paragraph) => (
                      <p key={paragraph}>{paragraph}</p>
                    ))}
                  </div>
                </section>
              ))}

              <section id="contacts" className="scroll-mt-32">
                <h2 className="border-b border-slate-200 pb-5 text-2xl font-semibold tracking-[-0.025em] text-slate-950 sm:text-3xl">
                  9. Контактная информация
                </h2>

                <div className="mt-6 space-y-3 text-base leading-8 text-slate-600 sm:text-lg">
                  <p className="font-medium text-slate-900">
                    ООО «УралСтройСталь»
                  </p>

                  <p>
                    Челябинская область, г. Магнитогорск, ул. 9 Мая, д. 7,
                    к. 1
                  </p>

                  <p>
                    Телефон:{" "}
                    <a
                      href="tel:+73519241698"
                      className="font-medium text-slate-900 transition-colors duration-300 hover:text-orange-500"
                    >
                      +7 (3519) 24-16-98
                    </a>
                  </p>

                  <p>
                    Email:{" "}
                    <a
                      href="mailto:info@uss-mgn.ru"
                      className="font-medium text-slate-900 transition-colors duration-300 hover:text-orange-500"
                    >
                      info@uss-mgn.ru
                    </a>
                  </p>

                  <p>Режим работы: Пн–Пт, 08:00–17:00</p>
                </div>
              </section>

              <div className="border-t border-slate-200 pt-8">
                <p className="text-sm leading-7 text-slate-400">
                  Последнее обновление документа: 30 июля 2026 года.
                </p>
              </div>
            </div>
          </article>
        </div>
      </section>
    </main>
  );
}