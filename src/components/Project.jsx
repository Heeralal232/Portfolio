import { usePortfolio } from "../context/AllData";

const Project = () => {
  const { projects } = usePortfolio();

  return (
    <section
      id="projects"
      className="
        relative py-28 px-6 overflow-hidden
        bg-transparent
        text-[color:var(--text-primary)]
      "
    >
      {/* Ambient glow (theme-aware) */}
      <div
        className="
          absolute -top-40 -left-40
          w-[520px] h-[520px]
          rounded-full blur-[140px]
          bg-[color:var(--glow-primary)]
          opacity-10
          transition-colors duration-500
        "
      />
      <div
        className="
          absolute -bottom-40 -right-40
          w-[520px] h-[520px]
          rounded-full blur-[140px]
          bg-[color:var(--glow-secondary)]
          opacity-10
          transition-colors duration-500
        "
      />

      <div className="relative max-w-7xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold mb-16 text-center">
          My{" "}
          <span className="text-[color:var(--accent)]">Projects</span>
        </h2>

        {/* Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-10">
          {projects.map((project) => (
            <div
              key={project.title}
              className="
                group relative mx-auto w-full max-w-sm
                rounded-2xl overflow-hidden
                card-bg
                transition-all duration-500 ease-out
                hover:-translate-y-3
                hover:shadow-xl
                hover:shadow-[color:var(--glow-primary)]/20
              "
            >
              {/* Top accent bar */}
              <div
                className="
                  h-1 w-full
                  bg-gradient-to-r
                  from-[color:var(--accent)]
                  to-[color:var(--accent-secondary)]
                "
              />

              {/* Hover glow overlay */}
              <div
                className="
                  pointer-events-none absolute inset-0
                  bg-gradient-to-br
                  from-[color:var(--glow-primary)]/10
                  to-[color:var(--glow-secondary)]/10
                  opacity-0 group-hover:opacity-100
                  transition-opacity duration-500
                "
              />

              <div className="relative p-6 flex flex-col h-full">
                {/* Title */}
                <h3 className="text-lg font-semibold mb-3 text-center">
                  {project.title}
                </h3>

                {/* Description */}
                <p className="text-sm leading-relaxed text-center flex-grow text-[color:var(--text-secondary)]">
                  {project.description}
                </p>

                {/* Tech stack */}
                <div className="flex justify-center gap-2 mt-5 flex-wrap">
                  {project.tech.map((tech) => (
                    <span
                      key={tech}
                      className="
                        text-xs px-3 py-1 rounded-full
                        bg-[color:var(--glass-bg)]
                        text-[color:var(--text-secondary)]
                        border border-[color:var(--border-color)]
                      "
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Actions */}
                <div className="mt-6 flex justify-center gap-3">
                  <a
                    href={project.demo || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      px-4 py-2 text-xs rounded-lg
                      bg-gradient-to-r
                      from-[color:var(--accent)]
                      to-[color:var(--accent-secondary)]
                      text-black font-medium
                      hover:scale-105 transition
                    "
                  >
                    View Project
                  </a>

                  <a
                    href={project.source || "#"}
                    target="_blank"
                    rel="noreferrer"
                    className="
                      px-4 py-2 text-xs rounded-lg
                      border border-[color:var(--border-color)]
                      text-[color:var(--text-primary)]
                      hover:bg-[color:var(--glass-bg)]
                      transition
                    "
                  >
                    Source Code
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Project;
