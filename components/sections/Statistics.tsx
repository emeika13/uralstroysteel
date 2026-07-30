import AnimatedCounter from "@/components/shared/AnimatedCounter";
import Reveal from "@/components/shared/Reveal";
export default function Statistics() {
  return (
    <section className="bg-white py-32">
      <Reveal>
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-orange-500 uppercase tracking-[0.4em] text-sm mb-6">
          Компания в цифрах
        </p>

        <h2 className="text-6xl font-semibold text-[#101828] mb-20">
          Нам доверяют крупнейшие
          <br />
          промышленные предприятия
        </h2>

        <div className="grid md:grid-cols-4 gap-10">

          <div>
            <h3 className="text-7xl font-bold text-orange-500">
              <AnimatedCounter value={17} />
            </h3>

            <p className="text-xl font-semibold mt-3">
              лет опыта
            </p>

            <p className="text-gray-500 mt-4 leading-8">
              Работаем с 2009 года.
            </p>

          </div>

          <div>

            <h3 className="text-7xl font-bold text-orange-500">
              <AnimatedCounter value={100} suffix="+" />
            </h3>

            <p className="text-xl font-semibold mt-3">
              объектов
            </p>

            <p className="text-gray-500 mt-4 leading-8">
              Выполнено на промышленных предприятиях.
            </p>

          </div>

          <div>

            <h3 className="text-7xl font-bold text-orange-500">
              <AnimatedCounter value={320} />
            </h3>

            <p className="text-xl font-semibold mt-3">
              сотрудников
            </p>

            <p className="text-gray-500 mt-4 leading-8">
              Инженеры, монтажники и производственный персонал.
            </p>

          </div>

          <div>

            <h3 className="text-4xl font-bold text-orange-500 leading-tight">
              Генеральный
              <br />
              подрядчик
            </h3>

            <p className="text-xl font-semibold mt-3">
              ПАО «ММК»
            </p>

            <p className="text-gray-500 mt-4 leading-8">
              Выполнение полного комплекса строительно-монтажных работ.
            </p>

          </div>

        </div>

      </div>
      </Reveal>
    </section>
  );
}