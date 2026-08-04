import AnimatedCounter from "@/components/shared/AnimatedCounter";
import Reveal from "@/components/shared/Reveal";

const statistics = [
  {
    type: "counter",
    value: 17,
    suffix: "",
    title: "лет опыта",
    description: "Работаем с 2009 года.",
  },
  {
    type: "counter",
    value: 100,
    suffix: "+",
    title: "объектов",
    description: "Выполнено на промышленных предприятиях.",
  },
  {
    type: "counter",
    value: 320,
    suffix: "",
    title: "сотрудников",
    description: "Инженеры, монтажники и производственный персонал.",
  },
  {
    type: "text",
    title: "Генеральный подрядчик",
    subtitle: "ПАО «ММК»",
    description:
      "Выполнение полного комплекса строительно-монтажных работ.",
  },
];

export default function Statistics() {
  return (
    <section className="overflow-hidden bg-white py-20 sm:py-24 lg:py-32">
      <Reveal>
        <div className="mx-auto max-w-7xl px-5 sm:px-7 lg:px-8">
          <p className="mb-5 text-xs uppercase tracking-[0.3em] text-orange-500 sm:mb-6 sm:text-sm sm:tracking-[0.4em]">
            Компания в цифрах
          </p>

          <h2 className="mb-12 max-w-5xl text-[clamp(38px,10vw,54px)] font-semibold leading-[1.04] tracking-[-0.035em] text-[#101828] sm:mb-16 sm:text-5xl lg:mb-20 lg:text-6xl">
            Нам доверяют крупнейшие
            <span className="mt-2 block">
              промышленные предприятия
            </span>
          </h2>

          <div className="grid gap-5 sm:grid-cols-2 sm:gap-6 lg:grid-cols-4 lg:gap-8">
            {statistics.map((item, index) => (
              <Reveal
                key={`${item.title}-${index}`}
                delay={index * 0.1}
              >
                <div className="h-full rounded-[24px] border border-slate-200 bg-white p-6 shadow-[0_14px_40px_rgba(15,23,42,0.06)] transition-all duration-300 hover:-translate-y-2 hover:border-orange-500/30 hover:shadow-[0_24px_55px_rgba(15,23,42,0.1)] sm:p-7 lg:rounded-3xl lg:p-8">
                  {item.type === "counter" ? (
                    <div className="text-[clamp(56px,14vw,76px)] font-bold leading-none tracking-[-0.05em] text-orange-500 lg:text-7xl">
                      <AnimatedCounter
                        value={item.value ?? 0}
                        suffix={item.suffix}
                      />
                    </div>
                  ) : (
                    <h3 className="max-w-full break-words text-[clamp(32px,8vw,42px)] font-bold leading-[1.08] tracking-[-0.035em] text-orange-500">
                      Генеральный
                      <span className="block">подрядчик</span>
                    </h3>
                  )}

                  <p className="mt-5 text-xl font-semibold leading-snug text-slate-950">
                    {item.type === "counter" ? item.title : item.subtitle}
                  </p>

                  <p className="mt-4 text-base leading-7 text-slate-500 sm:leading-8">
                    {item.description}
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