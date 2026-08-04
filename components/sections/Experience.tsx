import Reveal from "@/components/shared/Reveal";

const advantages = [
  {
    number: "01",
    title: "Промышленные объекты",
    description: "Работа в условиях действующего производства.",
  },
  {
    number: "02",
    title: "Инженерный подход",
    description: "Решения с учётом требований конкретного объекта.",
  },
  {
    number: "03",
    title: "Контроль качества",
    description: "Последовательный контроль на каждом этапе работ.",
  },
  {
    number: "04",
    title: "Безопасность",
    description: "Соблюдение требований промышленной безопасности.",
  },
];

export default function Experience() {
  return (
    <section
      id="about"
      className="overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      <Reveal>
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            {/* Левая часть */}
            <div className="min-w-0">
              <p className="mb-5 text-xs font-medium uppercase tracking-[0.3em] text-orange-500 sm:mb-6 sm:text-sm sm:tracking-[0.35em]">
                Опыт работы
              </p>

              <h2 className="max-w-full text-[clamp(38px,10vw,54px)] font-semibold leading-[1.03] tracking-[-0.035em] text-slate-900 sm:text-5xl lg:text-6xl">
                Опыт работы
                <span className="mt-2 block text-orange-500">
                  на промышленных
                </span>
                <span className="mt-2 block">объектах ММК</span>
              </h2>

              <p className="mt-7 max-w-xl text-base leading-8 text-slate-600 sm:mt-9 sm:text-lg lg:mt-10 lg:text-xl lg:leading-9">
                Компания выполняет проектирование, строительство, монтаж и
                демонтаж промышленных объектов. Опыт работы на объектах
                Магнитогорского металлургического комбината позволяет учитывать
                реальные требования производства, безопасности и эксплуатации.
              </p>

              <div className="mt-10 grid gap-7 sm:grid-cols-2 sm:gap-x-8 sm:gap-y-9 lg:mt-16 lg:gap-10">
                {advantages.map((item) => (
                  <div
                    key={item.number}
                    className="border-t border-slate-200 pt-5"
                  >
                    <div className="mb-3 text-sm font-medium text-orange-500">
                      {item.number}
                    </div>

                    <h3 className="mb-3 text-xl font-semibold leading-snug text-slate-900">
                      {item.title}
                    </h3>

                    <p className="text-base leading-7 text-slate-600">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Правая часть */}
            <div className="min-w-0">
              <div className="overflow-hidden rounded-[28px] border border-slate-200 bg-white shadow-[0_25px_65px_rgba(15,23,42,0.12)] sm:rounded-[32px]">
                <img
                  src="/mrk.png"
                  alt="Механоремонтный комплекс ММК"
                  className="h-[300px] w-full object-cover sm:h-[420px] lg:h-[520px]"
                />

                <div className="flex flex-col gap-5 bg-white p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
                  <div className="min-w-0">
                    <div className="mb-1 text-sm text-slate-500">
                      Производственный объект
                    </div>

                    <div className="text-lg font-semibold leading-snug text-slate-900 sm:text-xl">
                      Опыт работы на объектах ММК
                    </div>
                  </div>

                  <div className="w-fit shrink-0 rounded-xl bg-slate-900 px-5 py-3 font-semibold text-white">
                    ММК
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}