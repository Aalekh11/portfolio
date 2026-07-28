import React, { useMemo, useState } from "react";
import { FaBars, FaTimes } from "react-icons/fa";
import { Link } from "react-scroll";

function Header() {
  const [nav, setNav] = useState(false);

  const links = useMemo(() => {
    return [
      { id: 1, link: "home" },
      { id: 2, link: "about" },
      { id: 3, link: "experience" },
      { id: 4, link: "works" },
      { id: 5, link: "contact" },
    ];
  }, []);

  return (
    <header className="fixed top-0 z-50 w-full border-b border-white/10 bg-black/70 px-4 py-3 backdrop-blur-xl md:px-8 lg:px-12">
      <div className="mx-auto flex max-w-7xl items-center justify-between">
        <Link to="home" smooth delay={300} className="cursor-pointer text-sm font-semibold uppercase tracking-[0.3em] text-cyan-300">
          @alekh.karhadkar
        </Link>

        <nav className="hidden items-center gap-2 md:flex">
          {links.map(({ id, link }) => (
            <Link
              key={id}
              to={link}
              smooth
              delay={300}
              className="cursor-pointer rounded-full px-4 py-2 text-sm text-gray-300 transition hover:bg-white/10 hover:text-white"
            >
              {link === "home" ? "Home" : link === "about" ? "About" : link === "experience" ? "Experience" : link === "works" ? "Work" : "Contact"}
            </Link>
          ))}
        </nav>

        <div
          onClick={() => setNav(!nav)}
          className="z-10 cursor-pointer pr-1 text-gray-300 md:hidden"
        >
          {nav ? <FaTimes size={24} /> : <FaBars size={24} />}
        </div>
      </div>

      {nav && (
        <div className="fixed inset-0 top-[72px] z-40 flex h-screen flex-col items-center justify-center gap-6 bg-black/95 text-white md:hidden">
          {links.map(({ id, link }) => (
            <Link
              key={id}
              onClick={() => setNav(false)}
              to={link}
              smooth
              delay={300}
              className="text-2xl font-medium capitalize text-gray-200"
            >
              {link}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}

export default Header;
