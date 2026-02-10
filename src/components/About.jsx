import { usePortfolio } from "../context/AllData";

const About = () => {
  const { personal, education } = usePortfolio();

  return (
    <section
      id="about"
      className="
        relative py-28 px-6 overflow-hidden
        bg-transparent
        text-[color:var(--text-primary)]
      "
    >
      {/* Ambient background glow (theme-aware) */}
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

      <div className="relative max-w-6xl mx-auto">
        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-16">
          About{" "}
          <span className="text-[color:var(--accent)]">Me</span>
        </h2>

        <div className="grid md:grid-cols-2 gap-16 items-center">
          {/* LEFT — Profile Image */}
          <div className="flex justify-center">
            <div className="relative group">
              {/* Rotating glow ring (theme-aware) */}
              <div
                className="
                  absolute inset-[-18px]
                  rounded-full
                  glow-ring
                  animate-[spin_18s_linear_infinite]
                "
              />

              {/* Image wrapper */}
              <div
                className="
                  relative w-64 h-64 sm:w-72 sm:h-72
                  rounded-full overflow-hidden
                  bg-[color:var(--bg-secondary)]
                  border border-[color:var(--border-color)]
                  glow-inner
                  group-hover:scale-[1.04]
                  transition-all duration-500
                "
              >
                <img
                  src="https://images.unsplash.com/photo-1607746882042-944635dfe10e"
                  alt="profile"
                  className="
                    w-full h-full object-cover rounded-full
                    group-hover:scale-105
                    transition duration-500
                  "
                />
              </div>
            </div>
          </div>

          {/* RIGHT — Text Content */}
          <div className="space-y-6">
            <h3 className="text-2xl font-semibold">
              {personal.role}
            </h3>

            <p className="text-[color:var(--text-secondary)] leading-relaxed">
              {personal.intro}
            </p>

            <p className="text-[color:var(--text-secondary)] leading-relaxed">
              {education.description}
            </p>

            {/* Stats */}
            <div className="flex gap-6 pt-4">
              <div className="card-bg px-6 py-4 text-center hover:scale-105 transition">
                <h4 className="text-2xl font-bold text-[color:var(--accent)]">
                  10+
                </h4>
                <p className="text-sm text-[color:var(--text-secondary)]">
                  Projects
                </p>
              </div>

              <div className="card-bg px-6 py-4 text-center hover:scale-105 transition">
                <h4 className="text-2xl font-bold text-[color:var(--accent-secondary)]">
                  1+
                </h4>
                <p className="text-sm text-[color:var(--text-secondary)]">
                  Years Learning
                </p>
              </div>
            </div>

            {/* CTA */}
            <a
              href="#contact"
              className="
                inline-flex items-center gap-2
                mt-6 px-7 py-3 rounded-xl
                bg-gradient-to-r
                from-[color:var(--accent)]
                to-[color:var(--accent-secondary)]
                text-black font-medium
                hover:scale-105 transition
                shadow-lg
                shadow-[color:var(--accent)]/30
              "
            >
              Let’s Connect →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
