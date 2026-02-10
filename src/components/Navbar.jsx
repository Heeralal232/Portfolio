import { useState } from "react";
import { usePortfolio } from "../context/AllData";

const Navbar = () => {
  const { toggleTheme } = usePortfolio();
  const [open, setOpen] = useState(false);

  const navTag = ["home", "about", "skills", "projects"];

  return (
    <nav
      className="
        fixed top-0 left-0 w-full z-50
        backdrop-blur-md
        bg-[color:var(--glass-bg)]
        border-b border-[color:var(--border-color)]
        transition-colors duration-300
      "
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* Logo */}
        <h1
          className="
            text-xl font-semibold
            bg-gradient-to-r
            from-[color:var(--accent)]
            to-[color:var(--accent-secondary)]
            bg-clip-text text-transparent
          "
        >
          Portfolio
        </h1>

        {/* Menu (single structure – all devices) */}
        <ul
          className={`
            fixed md:static top-0 right-0
            h-screen md:h-auto
            w-72 md:w-auto

            bg-[color:var(--bg-tertiary)] md:bg-transparent

            flex flex-col md:flex-row
            gap-8 md:gap-6
            items-center

            pt-24 md:pt-0
            transition-transform duration-300 ease-in-out

            ${open ? "translate-x-0" : "translate-x-full"}
            md:translate-x-0
          `}
        >
          {/* Close button (mobile only) */}
          <li className="absolute top-5 right-5 md:hidden">
            <button
              onClick={() => setOpen(false)}
              className="
                text-2xl
                text-[color:var(--accent)]
                hover:text-[color:var(--accent-secondary)]
                transition-colors
              "
            >
              ✕
            </button>
          </li>

          {/* Nav Links */}
          {navTag.map((item) => (
            <li key={item}>
              <a
                href={`#${item}`}
                onClick={() => setOpen(false)}
                className="
                  text-sm uppercase tracking-wide
                  text-[color:var(--text-secondary)]
                  hover:text-[color:var(--accent)]
                  transition-colors duration-300
                "
              >
                {item}
              </a>
            </li>
          ))}

          {/* Theme Toggle */}
          <li>
            <button
              onClick={toggleTheme}
              className="
                px-4 py-2 rounded-lg text-sm font-medium

                bg-gradient-to-r
                from-[color:var(--accent)]
                to-[color:var(--accent-secondary)]

                text-black
                hover:scale-105
                transition-all duration-300
              "
            >
              Theme
            </button>
          </li>
        </ul>

        {/* Hamburger (mobile only) */}
        <button
          onClick={() => setOpen(true)}
          className="
            md:hidden text-2xl
            text-[color:var(--accent)]
            hover:text-[color:var(--accent-secondary)]
            transition-colors
          "
        >
          ☰
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
