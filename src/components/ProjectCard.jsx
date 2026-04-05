function ProjectLink({ href, label }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="inline-flex items-center rounded-xl border border-[#262626] bg-[#111111] px-3.5 py-2 text-xs font-medium text-[#F5F5F5] transition duration-200 hover:border-[#818CF8] hover:bg-[#161616]"
    >
      {label}
    </a>
  )
}

function ProjectCard({ project }) {
  const { label, title, description, stack, highlights = [], links = [], note } = project

  return (
    <article className="group flex h-full flex-col rounded-[1.75rem] border border-[#262626] bg-[#161616] p-6 transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-[#818CF8]/40 hover:shadow-[0_20px_50px_rgba(0,0,0,0.26)]">
      <div className="flex-1">
        {label ? (
          <p className="text-xs font-semibold tracking-[0.18em] text-[#818CF8] uppercase">
            {label}
          </p>
        ) : null}
        <h3 className="mt-2 text-xl font-semibold tracking-tight text-[#F5F5F5]">
          {title}
        </h3>
        <p className="mt-4 text-sm leading-7 text-[#A1A1AA]">{description}</p>

        <div className="mt-6 flex flex-wrap gap-2">
          {stack.map((item) => (
            <span
              key={item}
              className="rounded-full border border-[#262626] bg-[#111111] px-3 py-1.5 text-xs text-[#A1A1AA]"
            >
              {item}
            </span>
          ))}
        </div>

        {highlights.length ? (
          <div className="mt-6">
            <p className="text-xs font-semibold tracking-[0.18em] text-[#71717A] uppercase">
              Highlights
            </p>
            <ul className="mt-3 space-y-2 text-sm leading-7 text-[#A1A1AA]">
              {highlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#818CF8]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {links.map((link) => (
          <ProjectLink key={`${title}-${link.label}`} href={link.href} label={link.label} />
        ))}
      </div>

      {note ? (
        <p className="mt-5 text-xs leading-6 text-[#71717A]">{note}</p>
      ) : null}
    </article>
  )
}

export default ProjectCard
