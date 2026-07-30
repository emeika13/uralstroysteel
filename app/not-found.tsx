import Link from "next/link";

export default function NotFound() {
  return (
    <main className="relative flex min-h-screen items-center overflow-hidden bg-[#07101b] px-6 py-24 text-white">
      {/* Инженерная сетка */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.025)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.025)_1px,transparent_1px)] bg-[size:96px_96px]" />

      {/* Свечение */}
      <div className="absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-orange-500/10 blur-[130px]" />

      <div className="relative mx-auto w-full max-w-5xl">
        <p className="mb-8 text-sm uppercase tracking-[0.4em] text-orange-500">
          Ошибка навигации
        </p>

        <div className="border-y border-white/10 py-12 sm:py-16">
          <p className="text-[110px] font-semibold leading-none tracking-[-0.08em] text-white sm:text-[180px] lg:text-[240px]">
            404
          </p>

          <div className="mt-10 grid gap-10 lg:grid-cols-2 lg:items-end">
            <h1 className="text-4xl font-semibold leading-tight tracking-[-0.035em] sm:text-5xl lg:text-6xl">
              Страница
              <br />
              не найдена
            </h1>

            <div>
              <p className="max-w-lg text-lg leading-8 text-white/55">
                Возможно, страница была перемещена, удалена или адрес был
                введён неправильно.
              </p>

              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/"
                  className="group inline-flex items-center gap-6 rounded-2xl bg-orange-500 px-8 py-5 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:bg-orange-600 hover:shadow-[0_20px_45px_rgba(249,115,22,0.3)]"
                >
                  На главную

                  <span className="transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </Link>

                <Link
                  href="/#contacts"
                  className="inline-flex items-center rounded-2xl border border-white/15 bg-white/[0.04] px-8 py-5 font-medium text-white transition-all duration-300 hover:-translate-y-1 hover:border-white/30 hover:bg-white/[0.08]"
                >
                  Связаться с нами
                </Link>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col gap-3 text-sm text-white/35 sm:flex-row sm:items-center sm:justify-between">
          <p>ООО «УралСтройСталь»</p>

          <p>Инженерно-строительная компания</p>
        </div>
      </div>
    </main>
  );
}