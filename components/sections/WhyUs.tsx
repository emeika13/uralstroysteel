const advantages = [
  {
    number: "01",
    title: "17 лет опыта",
    text: "Работаем в промышленном строительстве с 2009 года.",
  },
  {
    number: "02",
    title: "Генеральный подрядчик ММК",
    text: "Реализуем крупные строительно-монтажные проекты для ПАО «ММК».",
  },
  {
    number: "03",
    title: "100+ объектов",
    text: "Промышленные здания, металлоконструкции, монтаж и демонтаж.",
  },
  {
    number: "04",
    title: "320 специалистов",
    text: "Инженеры, проектировщики, монтажники и производственный персонал.",
  },
];

export default function WhyUs() {
  return (
    <section className="bg-white py-32">
      <div className="mx-auto max-w-7xl px-8">
        <p className="mb-6 text-sm uppercase tracking-[0.4em] text-orange-500">
          Почему выбирают нас
        </p>

        <h2 className="max-w-4xl text-6xl font-semibold leading-tight text-[#101828]">
          Надёжный партнёр
          <br />
          для промышленного строительства
        </h2>

        <div className="mt-20 grid gap-8 md:grid-cols-2">
          {advantages.map((item) => (
            <article
              key={item.number}
              className="rounded-3xl border border-slate-200 bg-[#f8fafc] p-10"
            >
              <div className="text-sm font-medium text-orange-500">
                {item.number}
              </div>

              <h3 className="mt-8 text-3xl font-semibold text-[#101828]">
                {item.title}
              </h3>

              <p className="mt-5 max-w-xl text-lg leading-8 text-slate-600">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}