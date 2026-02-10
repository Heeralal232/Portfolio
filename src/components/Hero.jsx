import { usePortfolio } from "../context/AllData";

const Hero = () => {
  const { personal } = usePortfolio();

  return (
    <section
      id="home"
      className="
        relative min-h-screen flex items-center justify-center
        px-6 overflow-hidden
        bg-transparent
        text-[color:var(--text-primary)]
      "
    >
      {/* Background ambient glow (theme-aware) */}
      <div
        className="
          absolute -top-40 -left-40
          w-[500px] h-[500px]
          rounded-full blur-[120px]
          bg-[color:var(--glow-primary)]
          opacity-10
          transition-colors duration-500
        "
      />
      <div
        className="
          absolute -bottom-40 -right-40
          w-[500px] h-[500px]
          rounded-full blur-[120px]
          bg-[color:var(--glow-secondary)]
          opacity-10
          transition-colors duration-500
        "
      />

      <div className="relative text-center max-w-3xl animate-fadeIn">
        {/* Greeting */}
        <p
          className="
            text-sm tracking-widest uppercase mb-4
            text-[color:var(--accent)]
          "
        >
          Welcome to my portfolio
        </p>

        {/* Main Heading */}
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight">
          Hi, I&apos;m{" "}
          <span
            className="
              bg-gradient-to-r
              from-[color:var(--glow-primary)]
              via-[color:var(--accent)]
              to-[color:var(--glow-secondary)]
              bg-clip-text text-transparent
              drop-shadow-[0_0_22px_color-mix(in_srgb,var(--glow-primary)_40%,transparent)]
            "
          >
            {personal.name}
          </span>
        </h1>

        {/* Role */}
        <p className="mt-5 text-base sm:text-lg text-[color:var(--text-secondary)]">
          {personal.role}
        </p>

        {/* Tagline */}
        <p className="mt-4 max-w-xl mx-auto leading-relaxed text-[color:var(--text-secondary)]/90">
          {personal.tagline}
        </p>

        {/* Buttons */}
        <div className="mt-10 flex flex-wrap justify-center gap-4">
          <a
            href="#projects"
            className="
              px-7 py-3 rounded-xl
              bg-gradient-to-r
              from-[color:var(--accent)]
              to-[color:var(--accent-secondary)]
              text-black font-medium
              hover:scale-105 transition
              shadow-lg
              shadow-[color:var(--accent)]/30
            "
          >
            View Projects
          </a>

          <a
            href="#contact"
            className="
              px-7 py-3 rounded-xl
              border border-[color:var(--border-color)]
              text-[color:var(--text-primary)]
              hover:bg-[color:var(--glass-bg)]
              transition
            "
          >
            Contact Me
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div
        className="
          absolute bottom-8 left-1/2 -translate-x-1/2
          text-sm flex flex-col items-center
          text-[color:var(--text-secondary)]
          animate-bounce
        "
      >
        <span>Scroll</span>
        <span className="text-lg">⌄</span>
      </div>
    </section>
  );
};

export default Hero;
