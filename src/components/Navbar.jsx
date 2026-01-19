import { useState } from "react";

export default function Navbar({ setActiveSection }) {
  const [active, setActive] = useState("home");

  const links = [
    { id: "home", label: "Home" },
    { id: "about", label: "About" },
    { id: "skills", label: "Skills" },
    { id: "experience", label: "Experience" },
    { id: "projects", label: "Projects" },
    { id: "contact", label: "Contact" },
  ];

  const handleClick = (id) => {
    setActive(id);
    setActiveSection(id);
  };

  return (
    <nav className="
      fixed top-0 left-0 w-full z-50
      bg-yellow-100/90 backdrop-blur
      border-b-2 border-black
    ">
      <div className="
        max-w-7xl mx-auto
        px-10 py-4
        flex justify-end gap-10
      ">
        {links.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            onClick={() => handleClick(link.id)}
            className={`
              relative font-semibold tracking-wide
              transition-colors duration-300
              ${active === link.id
                ? "text-black"
                : "text-slate-700 hover:text-black"}
            `}
          >
            {link.label}

            {/* ACTIVE INDICATOR */}
            <span
              className={`
                absolute left-0 -bottom-1 h-0.75
                bg-black transition-all duration-300
                ${active === link.id ? "w-full" : "w-0"}
              `}
            />
          </a>
        ))}
      </div>
    </nav>
  );
}
