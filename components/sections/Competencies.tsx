import Reveal from "@/components/shared/Reveal";
export default function Competencies() {
  const items = [
    {
      number: "01",
      title: "Проектирование",
      text: "Разработка проектной документации для промышленных объектов."
    },
    {
      number: "02",
      title: "Строительство",
      text: "Возведение производственных зданий и сооружений."
    },
    {
      number: "03",
      title: "Монтаж",
      text: "Монтаж технологического оборудования и металлоконструкций."
    },
    {
      number: "04",
      title: "Демонтаж",
      text: "Безопасный демонтаж зданий, конструкций и оборудования."
    }
  ];

  return (
    <section id="services" className="bg-[#0b111b] py-32">
      <Reveal>
      <div className="max-w-7xl mx-auto px-8">

        <p className="uppercase tracking-[0.35em] text-orange-500 text-sm mb-6">
          Компетенции
        </p>

        <h2 className="text-6xl font-semibold text-white mb-20 leading-tight">
          Основные направления
          <br />
          деятельности компании
        </h2>

        <div className="grid grid-cols-2 gap-8">

          {items.map((item) => (

            <div
              key={item.number}
              className="group rounded-3xl border border-white/10 bg-white/5 p-10 transition-all duration-500 hover:bg-orange-500 hover:-translate-y-2"
            >

              <div className="text-orange-500 group-hover:text-white text-sm mb-8">
                {item.number}
              </div>

              <h3 className="text-3xl font-semibold text-white mb-6">
                {item.title}
              </h3>

              <p className="text-gray-300 group-hover:text-white leading-8">
                {item.text}
              </p>

            </div>

          ))}

        </div>

      </div>
      </Reveal>
    </section>
  );
}