function ContactItem({ label, value, href }) {
  return (
    <a
      href={href}
      target={href.startsWith('http') ? '_blank' : undefined}
      rel={href.startsWith('http') ? 'noreferrer' : undefined}
      className="group flex items-center justify-between rounded-2xl border border-[#262626] bg-[#111111] px-5 py-4 transition duration-300 hover:-translate-y-1 hover:scale-[1.01] hover:border-[#818CF8]/40 hover:shadow-[0_16px_36px_rgba(0,0,0,0.24)]"
    >
      <span className="text-sm tracking-[0.18em] text-[#71717A] uppercase">
        {label}
      </span>
      <span className="text-sm font-medium text-[#F5F5F5] transition group-hover:text-[#818CF8]">
        {value}
      </span>
    </a>
  )
}

function ContactSection({ contact }) {
  return (
    <section
      id="contact"
      className="scroll-mt-28 rounded-[2rem] border border-[#262626] bg-[#161616] px-6 py-10 shadow-[0_24px_60px_rgba(0,0,0,0.28)] transition duration-300 hover:scale-[1.01] hover:border-[#818CF8]/40 sm:px-8 sm:py-12"
    >
      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-end">
        <div>
          <p className="text-sm font-semibold tracking-[0.24em] text-[#71717A] uppercase">
            Contact
          </p>
          <h2 className="mt-4 max-w-2xl text-3xl font-semibold tracking-tight text-[#F5F5F5] sm:text-4xl">
            Let&apos;s build products that are robust, usable, and ready to grow.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-8 text-[#A1A1AA]">
            {contact.intro}
          </p>
          <p className="mt-4 max-w-2xl text-base leading-8 text-[#A1A1AA]">
            {contact.linksIntro}
          </p>
        </div>

        <div className="rounded-3xl border border-[#262626] bg-[#0A0A0A] p-5">
          <div className="space-y-3">
            {contact.links.map((item) => (
              <ContactItem
                key={item.label}
                label={item.label}
                value={item.value}
                href={item.href}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

export default ContactSection
