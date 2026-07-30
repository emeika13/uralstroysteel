import Link from "next/link";

const sections = [
  {
    id: "general",
    shortTitle: "Общие положения",
    title: "1. Общие положения",
    paragraphs: [
      "Настоящий документ определяет порядок обработки персональных данных пользователей сайта ООО «УралСтройСталь».",
      "Обработка персональных данных осуществляется в соответствии с требованиями законодательства Российской Федерации и настоящим документом.",
    ],
  },
  {
    id: "operator",
    shortTitle: "Оператор данных",
    title: "2. Оператор персональных данных",
    paragraphs: [
      "Оператором персональных данных является ООО «УралСтройСталь».",
      "Оператор организует обработку персональных данных, определяет цели обработки, состав обрабатываемых данных и действия, совершаемые с ними.",
    ],
  },
  {
    id: "data",
    shortTitle: "Перечень данных",
    title: "3. Перечень обрабатываемых данных",
    paragraphs: [
      "Оператор может обрабатывать имя пользователя, номер телефона, адрес электронной почты, сведения о компании, содержание обращения и иные данные, добровольно предоставленные через формы сайта.",
      "При использовании сайта также могут автоматически обрабатываться IP-адрес, сведения о браузере, тип устройства, файлы cookie и технические данные о посещении страниц.",
    ],
  },
  {
    id: "purposes",
    shortTitle: "Цели обработки",
    title: "4. Цели обработки персональных данных",
    paragraphs: [
      "Персональные данные обрабатываются для приёма и рассмотрения обращений, подготовки коммерческих предложений, обратной связи, заключения и исполнения договоров.",
      "Данные могут также использоваться для улучшения качества сайта, анализа обращений и обеспечения его технической безопасности.",
    ],
  },
  {
    id: "legal",
    shortTitle: "Правовые основания",
    title: "5. Правовые основания обработки",
    paragraphs: [
      "Основанием для обработки является согласие пользователя, выраженное при отправке формы обратной связи, а также необходимость исполнения договорных и преддоговорных отношений.",
      "В предусмотренных законодательством случаях обработка может осуществляться без отдельного согласия пользователя.",
    ],
  },
  {
    id: "operations",
    shortTitle: "Действия с данными",
    title: "6. Действия с персональными данными",
    paragraphs: [
      "Оператор может осуществлять сбор, запись, систематизацию, накопление, хранение, уточнение, использование, передачу в установленных законом случаях, обезличивание, блокирование и удаление персональных данных.",
      "Обработка может выполняться с использованием средств автоматизации или без их использования.",
    ],
  },
  {
    id: "storage",
    shortTitle: "Срок хранения",
    title: "7. Сроки хранения персональных данных",
    paragraphs: [
      "Персональные данные хранятся не дольше, чем этого требуют цели их обработки, если иной срок не установлен законодательством или договором.",
      "После достижения целей обработки данные подлежат удалению, обезличиванию или дальнейшему хранению при наличии законных оснований.",
    ],
  },
  {
    id: "protection",
    shortTitle: "Защита данных",
    title: "8. Защита персональных данных",
    paragraphs: [
      "Оператор принимает необходимые правовые, организационные и технические меры для защиты персональных данных от неправомерного доступа, изменения, уничтожения, копирования, блокирования и распространения.",
      "Доступ к персональным данным предоставляется только уполномоченным лицам, которым он необходим для выполнения рабочих обязанностей.",
    ],
  },
  {
    id: "rights",
    shortTitle: "Права пользователя",
    title: "9. Права субъекта персональных данных",
    paragraphs: [
      "Пользователь вправе получить сведения об обработке своих персональных данных, потребовать их уточнения, блокирования или удаления.",
      "Пользователь также вправе отозвать согласие на обработку данных, направив обращение на электронную почту оператора.",
    ],
  },
  {
    id: "withdrawal",
    shortTitle: "Отзыв согласия",
    title: "10. Отзыв согласия на обработку",
    paragraphs: [
      "Согласие может быть отозвано пользователем в любое время путём направления письменного или электронного обращения оператору.",
      "После получения отзыва оператор прекращает обработку данных, если отсутствуют иные законные основания для её продолжения.",
    ],
  },
];

export default function PersonalDataPage() {
  return (
    <main className="min-h-screen bg-[#07101b] text-white">
      <section className="relative overflow-hidden border-b border-white/10 px-6 pb-16 pt-28 sm:px-8 sm:pb-20 sm:pt-32 lg:pt-36">
        <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:96px_96px]" />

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
            Обработка
            <br />
            персональных данных
          </h1>

          <p className="mt-7 max-w-3xl text-base leading-8 text-white/55 sm:text-lg">
            Документ определяет порядок сбора, использования, хранения и защиты
            персональных данных пользователей сайта ООО «УралСтройСталь».
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] px-6 py-10 text-[#111827] sm:px-8 sm:py-12 lg:py-14">
        <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[360px_minmax(0,1fr)] lg:items-start lg:gap-12">
          <aside className="space-y-6 lg:sticky lg:top-28">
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
                    11
                  </span>

                  <span>Контактная информация</span>
                </a>
              </div>
            </nav>
          </aside>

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
                  11. Контактная информация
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