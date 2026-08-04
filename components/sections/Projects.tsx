import Reveal from "@/components/shared/Reveal";

export default function Projects() {
  return (
    <section
      id="projects"
      className="overflow-hidden bg-white py-20 sm:py-24 lg:py-32"
    >
      <Reveal>
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-orange-500 sm:mb-6 sm:text-sm sm:tracking-[0.35em]">
            Проекты
          </p>

          <h2 className="mb-12 text-[clamp(38px,10vw,54px)] font-semibold leading-[1.03] tracking-[-0.035em] text-slate-900 sm:mb-16 sm:text-5xl lg:mb-20 lg:text-6xl">
            Реализованные
            <span className="mt-2 block">объекты</span>
          </h2>

          <div className="overflow-hidden rounded-[28px] bg-[#0d1830] shadow-[0_30px_75px_rgba(15,23,42,0.16)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_40px_90px_rgba(15,23,42,0.24)] sm:rounded-[32px] lg:rounded-[36px]">
            <div className="grid lg:grid-cols-2">
              {/* Фото */}
              <div className="group relative min-h-[300px] overflow-hidden sm:min-h-[420px] lg:min-h-[650px]">
                <img
                  src="/mrk.png"
                  alt="Механоремонтный комплекс ММК"
                  className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1830]/30 via-transparent to-transparent lg:hidden" />
              </div>

              {/* Текст */}
              <div className="flex min-w-0 flex-col justify-center p-6 sm:p-9 lg:p-14 xl:p-16">
                <div className="mb-5 text-xs uppercase leading-6 tracking-[0.28em] text-orange-500 sm:mb-6 sm:text-sm sm:tracking-[0.35em]">
                  Производственный объект
                </div>

                <h3 className="text-[clamp(32px,8.5vw,46px)] font-semibold leading-[1.04] tracking-[-0.035em] text-white lg:text-5xl">
                  Механоремонтный
                  <span className="mt-1 block">комплекс</span>
                  <span className="mt-1 block">(МРК)</span>
                </h3>

                <p className="mt-7 max-w-xl text-base leading-8 text-slate-300 sm:text-lg lg:mt-10 lg:text-xl lg:leading-9">
                  Выполнение комплекса строительно-монтажных работ на
                  производственном объекте ММК. Проект реализован с соблюдением
                  требований промышленной безопасности и современных
                  строительных технологий.
                </p>

                <div className="mt-10 grid grid-cols-2 gap-6 border-t border-white/10 pt-7 sm:mt-12 sm:gap-10 lg:mt-16">
                  <div>
                    <div className="text-3xl font-bold text-orange-500 sm:text-4xl">
                      2025
                    </div>

                    <div className="mt-2 text-sm leading-6 text-slate-400 sm:text-base">
                      Год завершения
                    </div>
                  </div>

                  <div>
                    <div className="text-3xl font-bold text-orange-500 sm:text-4xl">
                      ММК
                    </div>

                    <div className="mt-2 text-sm leading-6 text-slate-400 sm:text-base">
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