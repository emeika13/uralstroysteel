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
    <section className="bg-[#0b1320] py-32 text-white">
      <Reveal>
        <div className="mx-auto max-w-7xl px-8">
          <p className="mb-6 text-sm uppercase tracking-[0.4em] text-orange-500">
            Этапы работы
          </p>

          <h2 className="mb-20 max-w-3xl text-6xl font-semibold leading-tight">
            Как мы реализуем
            <br />
            промышленные проекты
          </h2>

          <div className="grid gap-8 md:grid-cols-2 xl:grid-cols-4">
            {steps.map((step, index) => (
              <Reveal key={step.number} delay={index * 0.15}>
                <div
                  className="
                    group
                    h-full
                    rounded-3xl
                    bg-[#141d2b]
                    p-8
                    transition-all
                    duration-500
                    hover:-translate-y-3
                    hover:bg-[#1a2638]
                    hover:shadow-[0_25px_60px_rgba(0,0,0,0.35)]
                  "
                >
                  <div className="mb-8 text-5xl font-bold text-orange-500 transition-transform duration-500 group-hover:scale-110">
                    {step.number}
                  </div>

                  <h3 className="mb-4 text-2xl font-semibold transition-colors duration-300 group-hover:text-orange-500">
                    {step.title}
                  </h3>

                  <p className="leading-8 text-gray-400 transition-colors duration-300 group-hover:text-gray-300">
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