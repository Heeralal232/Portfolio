import { usePortfolio } from "../context/AllData";
import { FaGithub, FaLinkedinIn, FaInstagram, FaArrowUp } from "react-icons/fa";

const Footer = () => {
  const { personal } = usePortfolio();

  return (
    <footer
      className="
        relative overflow-hidden
        border-t border-[color:var(--border-color)]
        text-[color:var(--text-primary)]
      "
    >
      {/* Ambient glow (theme-aware) */}
      <div
        className="
          absolute -top-32 -left-32
          w-96 h-96 rounded-full blur-[140px]
          bg-[color:var(--glow-primary)]
          opacity-10
          transition-colors duration-500
        "
      />
      <div
        className="
          absolute -bottom-32 -right-32
          w-96 h-96 rounded-full blur-[140px]
          bg-[color:var(--glow-secondary)]
          opacity-10
          transition-colors duration-500
        "
      />

      <div className="relative max-w-7xl mx-auto px-6 py-14">
        {/* MAIN ROW */}
        <div className="grid grid-cols-1 md:grid-cols-3 items-center gap-8">

          {/* LEFT — BRAND */}
          <div className="text-center md:text-left">
            <h3 className="text-2xl font-semibold text-[color:var(--accent)]">
              Portfolio
            </h3>
            <p className="text-sm text-[color:var(--text-secondary)]">
              © {new Date().getFullYear()} {personal.name}. All rights reserved.
            </p>
          </div>

          {/* CENTER — SOCIAL ICONS */}
          <div className="flex justify-center gap-6">
            {[
              { href: "https://github.com", icon: <FaGithub size={18} /> },
              { href: "https://linkedin.com", icon: <FaLinkedinIn size={18} /> },
              { href: "https://instagram.com", icon: <FaInstagram size={18} /> },
            ].map((item, index) => (
              <a
                key={index}
                href={item.href}
                target="_blank"
                rel="noreferrer"
                className="
                  w-11 h-11 rounded-full
                  flex items-center justify-center
                  glass-card
                  text-[color:var(--text-secondary)]
                  hover:text-[color:var(--accent)]
                  hover:scale-110
                  transition-all duration-300
                "
              >
                {item.icon}
              </a>
            ))}
          </div>

          {/* RIGHT — BACK TO TOP */}
          <div className="flex justify-center md:justify-end">
            <button
              onClick={() =>
                window.scrollTo({ top: 0, behavior: "smooth" })
              }
              className="
                flex items-center gap-2
                px-5 py-2 rounded-xl
                glass-card
                text-[color:var(--text-secondary)]
                hover:text-[color:var(--accent)]
                transition-all duration-300
              "
            >
              <FaArrowUp />
              Top
            </button>
          </div>

        </div>
      </div>
    </footer>
  );
};

export default Footer;
