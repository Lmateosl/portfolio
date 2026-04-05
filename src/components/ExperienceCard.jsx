function ExperienceCard({ experience }) {
  const {
    title,
    context,
    overview,
    built,
    technologies,
    impact,
    note,
  } = experience

  return (
    <article className="group rounded-[2rem] border border-[#262626] bg-[#161616] p-7 transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-[#818CF8]/40 hover:shadow-[0_24px_60px_rgba(0,0,0,0.28)] sm:p-8">
      <div className="flex flex-col gap-4 border-b border-[#262626] pb-6">
        <div>
          <p className="text-sm font-semibold tracking-[0.18em] text-[#71717A] uppercase">
            {context}
          </p>
          <h3 className="mt-3 text-2xl font-semibold tracking-tight text-[#F5F5F5] sm:text-3xl">
            {title}
          </h3>
        </div>
      </div>

      <div className="mt-7 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#71717A] uppercase">
              Overview
            </p>
            <p className="mt-3 text-sm leading-7 text-[#A1A1AA]">{overview}</p>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#71717A] uppercase">
              What I Built
            </p>
            <ul className="mt-3 space-y-3 text-sm leading-7 text-[#A1A1AA]">
              {built.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#818CF8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="space-y-6">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#71717A] uppercase">
              Technologies
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-full border border-[#262626] bg-[#111111] px-3 py-1.5 text-xs text-[#A1A1AA]"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#71717A] uppercase">
              Impact
            </p>
            <p className="mt-3 text-sm leading-7 text-[#A1A1AA]">{impact}</p>
          </div>
        </div>
      </div>

      {note ? (
        <p className="mt-7 inline-flex rounded-full border border-[#262626] bg-[#111111] px-4 py-2 text-xs font-medium tracking-[0.08em] text-[#A1A1AA]">
          {note}
        </p>
      ) : null}
    </article>
  )
}

export default ExperienceCard
