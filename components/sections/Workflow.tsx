import Reveal from "@/components/shared/Reveal";

const steps = [
  {
    number: "01",
    title: "Анализ",
    description:
      "Изучаем объект, техническое задание и требования заказчика.",
  },
  {
    number: "02",
    title: "Проектирование",
    description:
      "Разрабатываем инженерные решения и документацию.",
  },
  {
    number: "03",
    title: "Строительство",
    description:
      "Выполняем строительно-монтажные работы согласно проекту.",
  },
  {
    number: "04",
    title: "Сдача объекта",
    description:
      "Проверка качества, запуск и передача объекта заказчику.",
  },
];

export default function Workflow() {
  return (
    <section className="overflow-hidden bg-[#0b1320] py-20 text-white sm:py-24 lg:py-32">
      <Reveal>
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-orange-500 sm:mb-6 sm:text-sm sm:tracking-[0.4em]">
            Этапы работы
          </p>

          <h2 className="mb-12 max-w-3xl text-[clamp(38px,10vw,54px)] font-semibold leading-[1.04] tracking-[-0.035em] sm:mb-16 sm:text-5xl lg:mb-20 lg:text-6xl">
            Как мы реализуем
            <span className="mt-2 block">
              промышленные проекты
            </span>
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-4 xl:gap-8">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.12}>
                <div className="group h-full rounded-[24px] border border-white/[0.06] bg-[#141d2b] p-6 transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/30 hover:bg-[#1a2638] hover:shadow-[0_25px_60px_rgba(0,0,0,0.35)] sm:p-8 lg:rounded-3xl">
                  <div className="mb-7 text-4xl font-bold text-orange-500 transition-transform duration-300 group-hover:translate-x-1 sm:mb-8 sm:text-5xl">
                    {step.number}
                  </div>

                  <h3 className="mb-4 break-words text-2xl font-semibold leading-tight text-white transition-colors duration-300 group-hover:text-orange-500">
                    {step.title}
                  </h3>

                  <p className="text-base leading-7 text-gray-400 transition-colors duration-300 group-hover:text-gray-300 sm:leading-8">
                    {step.description}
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