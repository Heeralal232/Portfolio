import { usePortfolio } from "../context/AllData";

const Skills = () => {
  const { skills } = usePortfolio();

  return (
    <section
      id="skills"
      className="
        relative py-24 px-6 overflow-hidden
        bg-transparent
        text-[color:var(--text-primary)]
      "
    >
      {/* Subtle background glow (theme-aware) */}
      <div
        className="
          absolute -top-32 -left-32
          w-96 h-96 rounded-full blur-3xl
          bg-[color:var(--glow-primary)]
          opacity-5
          transition-colors duration-500
        "
      />
      <div
        className="
          absolute -bottom-32 -right-32
          w-96 h-96 rounded-full blur-3xl
          bg-[color:var(--glow-secondary)]
          opacity-5
          transition-colors duration-500
        "
      />

      <div className="relative max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold text-center mb-14">
          My{" "}
          <span className="text-[color:var(--accent)]">Skills</span>
        </h2>

        {/* Skills Grid */}
        <div className="grid sm:grid-cols-2 gap-6">
          {skills.map((skill) => (
            <div
              key={skill.name}
              className="
                card-bg p-6 rounded-2xl
                hover:scale-[1.02]
                transition-all duration-300
              "
            >
              {/* Top row */}
              <div className="flex justify-between items-center mb-3">
                <h3 className="font-medium tracking-wide">
                  {skill.name}
                </h3>
                <span className="text-sm font-semibold text-[color:var(--accent)]">
                  {skill.value}%
                </span>
              </div>

              {/* Progress bar background */}
              <div
                className="
                  w-full h-3 rounded-full overflow-hidden
                  bg-[color:var(--bg-tertiary)]
                "
              >
                {/* Progress bar fill */}
                <div
                  className="
                    h-3 rounded-full
                    bg-gradient-to-r
                    from-[color:var(--glow-primary)]
                    to-[color:var(--glow-secondary)]
                    shadow-[0_0_14px_color-mix(in_srgb,var(--glow-primary)_50%,transparent)]
                    transition-all duration-700
                  "
                  style={{ width: `${skill.value}%` }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Skills;
