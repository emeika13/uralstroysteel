import Reveal from "@/components/shared/Reveal";
export default function Projects() {
  return (
    <section id="projects" className="bg-white py-32">
      <Reveal>

      <div className="max-w-7xl mx-auto px-8">

        <p className="uppercase tracking-[0.35em] text-orange-500 text-sm mb-6">
          Проекты
        </p>

        <h2 className="text-6xl font-semibold text-slate-900 mb-20">
          Реализованные
          <br />
          объекты
        </h2>

        <div className="overflow-hidden rounded-[36px] bg-slate-900 shadow-xl transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_80px_rgba(0,0,0,0.25)]">

          <div className="grid grid-cols-2">

            <div className="relative overflow-hidden">

              <img
                src="/mrk.png"
                alt="МРК"
                className="h-[650px] w-full object-cover transition-all duration-700 ease-out hover:scale-110"
              />

            </div>

            <div className="p-16 flex flex-col justify-center">

              <div className="text-orange-500 uppercase tracking-[0.35em] text-sm mb-6">
                Производственный объект
              </div>

              <h3 className="text-white text-5xl font-semibold leading-tight">

                Механоремонтный
                <br />
                комплекс
                <br />
                (МРК)

              </h3>

              <p className="text-slate-300 text-xl leading-9 mt-10">

                Выполнение комплекса строительно-монтажных работ
                на производственном объекте ММК.

                Проект реализован с соблюдением требований
                промышленной безопасности и современных
                строительных технологий.

              </p>

              <div className="flex gap-10 mt-16">

                <div>

                  <div className="text-orange-500 text-4xl font-bold">
                    2025
                  </div>

                  <div className="text-slate-400 mt-2">
                    Год завершения
                  </div>

                </div>

                <div>

                  <div className="text-orange-500 text-4xl font-bold">
                    ММК
                  </div>

                  <div className="text-slate-400 mt-2">
                    Заказчик
                  </div>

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