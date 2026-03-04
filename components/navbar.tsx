"use client";

import { useEffect, useRef } from "react";

export default function Navbar() {
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    // Get the top position of the Projects section
    const projectsSection = document.getElementById("projects");
    const projectsTop = projectsSection?.offsetTop || 800; // fallback

    const handleScroll = () => {
      const scrollY = window.scrollY;

      if (scrollY + 60 < projectsTop) {
        // Still over Hero video → white text, transparent navbar
        nav.style.background = "rgba(0,0,0,0)";
        nav.style.backdropFilter = "blur(0px)";
        nav.style.color = "white";
        // button style over dark
        const button = nav.querySelector("a[href='#contact']") as HTMLElement;
        if (button) {
          button.style.color = "white";
          button.style.borderColor = "white";
          button.style.backgroundColor = "transparent";
        }
      } else {
        // Reached Projects or any light section → white bg, dark text
        nav.style.background = "rgba(255,255,255,0.95)";
        nav.style.backdropFilter = "blur(6px)";
        nav.style.color = "rgb(30,30,30)";
        // button style over light
        const button = nav.querySelector("a[href='#contact']") as HTMLElement;
        if (button) {
          button.style.color = "#7C3AED"; // purple
          button.style.borderColor = "#7C3AED";
          button.style.backgroundColor = "transparent";
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    handleScroll(); // initialize

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      ref={navRef}
      className="fixed top-0 w-full z-50 transition-colors duration-200"
      style={{ background: "rgba(0,0,0,0)", color: "white" }}
    >
      <div className="max-w-6xl mx-auto px-6 py-5 flex items-center justify-between">
        <h1 className="text-xl tracking-[0.2em] font-semibold">
          <span className="text-purple-600">ORN</span>ATE
        </h1>

        <div className="hidden md:flex items-center gap-8">
          {["Projects", "About", "Features"].map((item) => (
            <a
              key={item}
              href={`#${item.toLowerCase()}`}
              className="text-sm transition-colors duration-200 hover:text-purple-600"
            >
              {item}
            </a>
          ))}

          <a
            href="#contact"
            className="ml-6 px-5 py-2 text-sm font-medium rounded-sm border border-white text-white transition-all duration-200"
          >
            Contact
          </a>
        </div>
      </div>
    </nav>
  );
}
