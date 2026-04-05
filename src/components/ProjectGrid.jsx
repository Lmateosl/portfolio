import ProjectCard from './ProjectCard'

function ProjectGrid({ title, description, projects }) {
  return (
    <section>
      <div>
        <h3 className="text-2xl font-semibold tracking-tight text-white">
          {title}
        </h3>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-neutral-400">
          {description}
        </p>
      </div>

      <div className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  )
}

export default ProjectGrid
