import Reveal from "@/components/shared/Reveal";

const items = [
  {
    number: "01",
    title: "Проектирование",
    text: "Разработка проектной документации для промышленных объектов.",
  },
  {
    number: "02",
    title: "Строительство",
    text: "Возведение производственных зданий и сооружений.",
  },
  {
    number: "03",
    title: "Монтаж",
    text: "Монтаж технологического оборудования и металлоконструкций.",
  },
  {
    number: "04",
    title: "Демонтаж",
    text: "Безопасный демонтаж зданий, конструкций и оборудования.",
  },
];

export default function Competencies() {
  return (
    <section
      id="services"
      className="overflow-hidden bg-[#0b111b] py-20 sm:py-24 lg:py-32"
    >
      <Reveal>
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-orange-500 sm:mb-6 sm:text-sm sm:tracking-[0.35em]">
            Компетенции
          </p>

          <h2 className="mb-12 max-w-4xl text-[clamp(38px,10vw,54px)] font-semibold leading-[1.04] tracking-[-0.035em] text-white sm:mb-16 sm:text-5xl lg:mb-20 lg:text-6xl">
            Основные направления
            <span className="mt-2 block">
              деятельности компании
            </span>
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:gap-8">
            {items.map((item, index) => (
              <Reveal
                key={item.number}
                delay={index * 0.1}
              >
                <div className="group h-full rounded-[24px] border border-white/10 bg-white/[0.045] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/50 hover:bg-orange-500 sm:p-8 lg:rounded-3xl lg:p-10">
                  <div className="mb-7 text-sm font-medium text-orange-500 transition-colors duration-300 group-hover:text-white lg:mb-8">
                    {item.number}
                  </div>

                  <h3 className="mb-4 break-words text-2xl font-semibold leading-tight text-white transition-colors duration-300 sm:text-[26px] lg:mb-6 lg:text-3xl">
                    {item.title}
                  </h3>

                  <p className="text-base leading-7 text-gray-300 transition-colors duration-300 group-hover:text-white sm:leading-8">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}