import Reveal from "@/components/shared/Reveal";
export default function Experience() {
  return (
    <section id="about" className="bg-white py-32">
      <Reveal>
      <div className="mx-auto max-w-7xl px-8">

        <div className="grid grid-cols-2 gap-20 items-center">

          {/* Левая часть */}

          <div>

            <p className="text-orange-500 tracking-[0.35em] uppercase text-sm font-medium mb-6">
              Опыт работы
            </p>

            <h2 className="text-6xl font-semibold leading-tight text-slate-900">

              Опыт работы

              <br />

              <span className="text-orange-500">
                на промышленных
              </span>

              <br />

              объектах ММК

            </h2>

            <p className="mt-10 text-xl leading-9 text-slate-600 max-w-xl">

              Компания выполняет проектирование, строительство,
              монтаж и демонтаж промышленных объектов.
              Опыт работы на объектах Магнитогорского металлургического
              комбината позволяет учитывать реальные требования
              производства, безопасности и эксплуатации.

            </p>

            <div className="grid grid-cols-2 gap-10 mt-16">

              <div>

                <div className="text-orange-500 text-sm mb-3">
                  01
                </div>

                <h3 className="font-semibold text-xl text-slate-900 mb-3">
                  Промышленные объекты
                </h3>

                <p className="text-slate-600">
                  Работа в условиях действующего производства.
                </p>

              </div>

              <div>

                <div className="text-orange-500 text-sm mb-3">
                  02
                </div>

                <h3 className="font-semibold text-xl text-slate-900 mb-3">
                  Инженерный подход
                </h3>

                <p className="text-slate-600">
                  Решения с учётом требований конкретного объекта.
                </p>

              </div>

              <div>

                <div className="text-orange-500 text-sm mb-3">
                  03
                </div>

                <h3 className="font-semibold text-xl text-slate-900 mb-3">
                  Контроль качества
                </h3>

                <p className="text-slate-600">
                  Последовательный контроль на каждом этапе работ.
                </p>

              </div>

              <div>

                <div className="text-orange-500 text-sm mb-3">
                  04
                </div>

                <h3 className="font-semibold text-xl text-slate-900 mb-3">
                  Безопасность
                </h3>

                <p className="text-slate-600">
                  Соблюдение требований промышленной безопасности.
                </p>

              </div>

            </div>

          </div>

          {/* Правая часть */}

          <div>

            <div className="overflow-hidden rounded-[32px] shadow-2xl border border-slate-200">

              <img
                src="/mrk.png"
                alt="МРК"
                className="w-full h-[520px] object-cover"
              />

              <div className="bg-white p-8 flex items-center justify-between">

                <div>

                  <div className="text-sm text-slate-500 mb-1">
                    Производственный объект
                  </div>

                  <div className="text-xl font-semibold text-slate-900">
                    Опыт работы на объектах ММК
                  </div>

                </div>

                <div className="bg-slate-900 text-white rounded-xl px-5 py-3 font-semibold">
                  MMK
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