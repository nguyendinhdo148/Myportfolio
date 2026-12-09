import React, { useState, useEffect } from "react";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";

const navItems = [
  { name: "Giới thiệu", href: "#introduce" },
  { name: "Kỹ năng", href: "#skills" },
  { name: "Dự án", href: "#projects" },
  { name: "Kinh nghiệm", href: "#Work-experience" },
];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 10);
    handleScroll();
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Cuộn mượt tới section
  const handleNavClick = (e, href) => {
    e.preventDefault();
    document.querySelector(href)?.scrollIntoView({ behavior: "smooth" });
    setIsMenuOpen(false);
  };

  return (
    <nav
      className={cn(
        "fixed top-0 inset-x-0 z-50 transition-all duration-300",
        isScrolled
          ? "py-3 bg-background/75 backdrop-blur-xl border-b border-foreground/10"
          : "py-5 bg-transparent border-b border-transparent"
      )}
    >
      <div className="max-w-6xl mx-auto px-5 sm:px-6 flex items-center justify-between">
        <a
          href="#introduce"
          onClick={(e) => handleNavClick(e, "#introduce")}
          className="relative z-50 flex items-center gap-3"
        >
          <img
            src="/logotab.jpg"
            alt=""
            className="w-8 h-8 rounded-full object-cover ring-1 ring-primary/40"
          />
          <span className="font-display text-lg sm:text-xl font-medium tracking-tight text-foreground">
            Nguyễn Đình Đô
          </span>
        </a>

        {/* Desktop */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={(e) => handleNavClick(e, item.href)}
              className="relative text-sm text-foreground/70 transition-colors hover:text-foreground after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-primary after:transition-transform after:duration-300 hover:after:scale-x-100"
            >
              {item.name}
            </a>
          ))}
          <a
            href="#contact"
            onClick={(e) => handleNavClick(e, "#contact")}
            className="rounded-full border border-primary/60 px-5 py-2 text-sm font-medium text-primary transition-colors hover:bg-primary hover:text-primary-foreground"
          >
            Liên hệ
          </a>
        </div>

        {/* Mobile */}
        <button
          className="md:hidden relative z-50 w-10 h-10 grid place-items-center rounded-full text-foreground"
          onClick={() => setIsMenuOpen((prev) => !prev)}
          aria-label={isMenuOpen ? "Đóng menu" : "Mở menu"}
          aria-expanded={isMenuOpen}
        >
          {isMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {isMenuOpen && (
        <div className="md:hidden fixed inset-0 z-40 bg-background/95 backdrop-blur-xl flex flex-col justify-center px-8">
          <ul className="space-y-2">
            {[...navItems, { name: "Liên hệ", href: "#contact" }].map((item, i) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="flex items-baseline gap-4 py-3 border-b border-foreground/10 text-foreground hover:text-primary transition-colors"
                >
                  <span className="text-xs tabular-nums text-primary">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-3xl">{item.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
