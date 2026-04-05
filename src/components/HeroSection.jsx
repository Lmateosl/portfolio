function HeroSection({
  image,
  headline,
  description,
  primaryCta,
  secondaryCta,
  highlights,
}) {
  return (
    <section className="grid scroll-mt-28 gap-20 lg:grid-cols-[1.28fr_0.72fr] lg:items-start">
      <div className="max-w-2xl">
        <p className="inline-flex rounded-full border border-[#262626] bg-[#111111] px-4 py-2 text-xs font-semibold tracking-[0.22em] text-[#A1A1AA] uppercase">
          Senior Frontend Engineer
        </p>
        <h1 className="mt-7 max-w-4xl text-4xl font-bold tracking-tight text-[#F5F5F5] sm:text-5xl lg:text-6xl lg:leading-[1.04]">
          {headline}
        </h1>
        <p className="mt-7 max-w-2xl text-base leading-8 text-[#A1A1AA] sm:text-lg">
          {description}
        </p>

        <div className="mt-9 flex flex-col gap-4 sm:flex-row">
          <a
            href={primaryCta.href}
            className="inline-flex items-center justify-center rounded-xl bg-linear-to-r from-[#6366F1] to-[#818CF8] px-6 py-3.5 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(99,102,241,0.28)] transition duration-300 hover:scale-[1.01] hover:shadow-[0_16px_36px_rgba(99,102,241,0.32)]"
          >
            {primaryCta.label}
          </a>
          <a
            href={secondaryCta.href}
            className="inline-flex items-center justify-center rounded-xl border border-[#262626] bg-[#111111] px-6 py-3.5 text-sm font-semibold text-[#F5F5F5] transition duration-300 hover:scale-[1.01] hover:border-[#818CF8] hover:bg-[#161616]"
          >
            {secondaryCta.label}
          </a>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-3">
          {highlights.map((item) => (
            <div
              key={item.label}
              className="rounded-2xl border border-[#262626] bg-[#161616] px-5 py-4 transition duration-300 hover:-translate-y-1 hover:shadow-[0_16px_36px_rgba(0,0,0,0.24)]"
            >
              <p className="text-xl font-semibold text-[#F5F5F5]">{item.value}</p>
              <p className="mt-2 text-sm text-[#A1A1AA]">{item.label}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="hidden justify-center lg:translate-y-10 lg:flex lg:justify-self-end">
        <div className="relative">
          <div className="absolute inset-0 rounded-full bg-[#6366F1]/10 blur-2xl" />
          <img
            src={image.src}
            alt={image.alt}
            className="relative aspect-square w-32 rounded-full border border-[#262626] object-cover opacity-90 shadow-[0_16px_36px_rgba(0,0,0,0.28)] brightness-95 lg:w-40"
          />
        </div>
      </div>
    </section>
  )
}

export default HeroSection
