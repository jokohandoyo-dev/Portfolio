import { useState, useEffect } from "react";

const Navbar = () => {
  const [showFloating, setShowFloating] = useState(false);
  const [active, setActive] = useState("home");

  const navLinks = [
    { name: "Home", href: "#home" },
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Contact", href: "#contact" },
  ];

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      // Floating hanya untuk mobile
      if (window.innerWidth < 768) {
        if (window.scrollY > lastScrollY && window.scrollY > 100) {
          setShowFloating(true);
        } else if (window.scrollY < 100) {
          setShowFloating(false);
        }
      }

      // Highlight link aktif
      const scrollPos = window.scrollY + 100;
      navLinks.forEach((link) => {
        const section = document.querySelector(link.href);
        if (
          section &&
          scrollPos >= section.offsetTop &&
          scrollPos < section.offsetTop + section.offsetHeight
        ) {
          setActive(link.name.toLowerCase());
        }
      });

      // Progress bar scroll
      const progressBar = document.getElementById("scrollProgress");
      const scrollHeight = document.body.scrollHeight - window.innerHeight;
      const scrollPercent = (window.scrollY / scrollHeight) * 100;
      if (progressBar) {
        progressBar.style.width = `${scrollPercent}%`;
      }

      lastScrollY = window.scrollY;
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      {/* ==== Navbar Utama (selalu tampil di desktop) ==== */}
      <nav className="fixed w-full z-50 backdrop-blur-lg bg-slate-900/90 transition-all duration-500">
        <div className="max-w-6xl mx-auto px-6 py-3 flex justify-between items-center">
          {/* Logo */}
          <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-500">
            Portfolio
          </h1>

          {/* Menu Desktop */}
          <ul className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <li key={link.name}>
                <a
                  href={link.href}
                  className={`relative font-medium transition-all duration-300 ${
                    active === link.name.toLowerCase()
                      ? "text-cyan-400"
                      : "text-gray-200 hover:text-cyan-400"
                  }`}
                >
                  {link.name}
                  <span className="absolute left-0 -bottom-1 w-0 h-[2px] bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-300 hover:w-full"></span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Progress bar */}
        <div
          id="scrollProgress"
          className="absolute bottom-0 left-0 h-[3px] bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-150"
          style={{ width: "0%" }}
        ></div>
      </nav>

      {/* ==== Floating Navbar (khusus mobile) ==== */}
      <div
        className={`md:hidden fixed top-5 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ${
          showFloating
            ? "opacity-100 translate-y-0"
            : "opacity-0 -translate-y-10 pointer-events-none"
        }`}
      >
        <div className="flex gap-5 px-6 py-3 bg-slate-900/70 backdrop-blur-lg border border-slate-700 rounded-full shadow-lg">
          {navLinks.map((link) => (
            <a
              key={link.name}
              href={link.href}
              className={`text-sm font-medium transition-all ${
                active === link.name.toLowerCase()
                  ? "text-cyan-400"
                  : "text-gray-300 hover:text-cyan-400"
              }`}
            >
              {link.name}
            </a>
          ))}
        </div>
      </div>
    </>
  );
};

export default Navbar;
