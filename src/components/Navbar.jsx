import { useEffect, useState } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import { Menu, X } from "lucide-react";
import BrandMark from "./BrandMark";
import { gymInfo } from "../data/gymData";

const navItems = [
  { name: "Home", sectionId: "home", path: "/" },
  { name: "About", sectionId: "about", path: "/about" },
  { name: "Programs", sectionId: "programs", path: "/programs" },
  { name: "Trainers", sectionId: "trainers", path: "/trainers" },
  { name: "Membership", sectionId: "membership", path: "/membership" },
  { name: "Contact", sectionId: "contact", path: "/contact" },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (location.pathname !== "/") return;

    const sectionIds = navItems.map((item) => item.sectionId);
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px" }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [location.pathname]);

  useEffect(() => {
    const handleEscape = (e) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    window.addEventListener("keydown", handleEscape);
    return () => window.removeEventListener("keydown", handleEscape);
  }, []);

  const handleSectionNavigation = (e, sectionId) => {
    e.preventDefault();
    setIsOpen(false);
    if (location.pathname === "/") {
      const target = document.getElementById(sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        setActiveSection(sectionId);
        return;
      }
    }
    navigate(`/#${sectionId}`);
  };

  const isItemActive = (item) => {
    if (location.pathname === "/") {
      return activeSection === item.sectionId;
    }
    return location.pathname === item.path;
  };

  const renderNavLink = (item) => {
    const active = isItemActive(item);
    const baseClass = "relative py-1 text-xs font-medium uppercase tracking-[0.16em] transition-colors focus:outline-none focus-visible:text-orange-500";
    const activeClass = active ? "text-white" : "text-zinc-400 hover:text-zinc-100";

    // On home page: hash scroll. On sub-pages: route navigation.
    if (location.pathname === "/") {
      return (
        <a
          key={item.name}
          href={`/#${item.sectionId}`}
          onClick={(e) => handleSectionNavigation(e, item.sectionId)}
          className={`${baseClass} ${activeClass}`}
        >
          {item.name}
          {active && (
            <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-orange-500" aria-hidden="true" />
          )}
        </a>
      );
    }

    return (
      <Link
        key={item.name}
        to={item.path}
        onClick={() => setIsOpen(false)}
        className={`${baseClass} ${activeClass}`}
      >
        {item.name}
        {active && (
          <span className="absolute inset-x-0 -bottom-1 h-0.5 bg-orange-500" aria-hidden="true" />
        )}
      </Link>
    );
  };

  const renderMobileNavLink = (item) => {
    const active = isItemActive(item);
    const baseClass = "py-3.5 text-sm font-medium uppercase tracking-[0.16em] transition-colors";
    const activeClass = active ? "text-orange-500" : "text-zinc-300";

    if (location.pathname === "/") {
      return (
        <a
          key={item.name}
          href={`/#${item.sectionId}`}
          onClick={(e) => handleSectionNavigation(e, item.sectionId)}
          className={`${baseClass} ${activeClass}`}
        >
          {item.name}
        </a>
      );
    }

    return (
      <Link
        key={item.name}
        to={item.path}
        onClick={() => setIsOpen(false)}
        className={`${baseClass} ${activeClass}`}
      >
        {item.name}
      </Link>
    );
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        scrolled || isOpen
          ? "border-b border-white/10 bg-[#08080A]/95 backdrop-blur-sm"
          : "border-b border-white/10 bg-[#08080A]/60 backdrop-blur-sm"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 sm:px-8"
      >
        <Link
          to="/"
          onClick={(e) => handleSectionNavigation(e, "home")}
          aria-label="ROCK XTREME FITNESS 2.0 Home"
          className="focus:outline-none focus-visible:ring-1 focus-visible:ring-orange-500"
        >
          <BrandMark />
        </Link>

        <div className="hidden lg:flex items-center gap-7">
          {navItems.map(renderNavLink)}
        </div>

        <div className="hidden lg:flex items-center gap-6">
          <a
            href={gymInfo.phones[0].tel}
            className="text-xs font-medium tracking-wider tabular-nums text-zinc-300 transition-colors hover:text-orange-500"
          >
            {gymInfo.phones[0].raw}
          </a>
          <Link
            to="/#membership"
            onClick={(e) => handleSectionNavigation(e, "membership")}
            className="bg-orange-500 px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.16em] text-[#08080A] transition-colors hover:bg-orange-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
          >
            Join Now
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setIsOpen((prev) => !prev)}
          aria-expanded={isOpen}
          aria-label={isOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden p-2 text-zinc-100 transition-colors hover:text-orange-500 focus:outline-none"
        >
          {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </nav>

      {isOpen && (
        <div className="lg:hidden border-t border-white/10 bg-[#08080A] px-5 py-6">
          <div className="flex flex-col divide-y divide-white/10">
            {navItems.map(renderMobileNavLink)}
          </div>

          <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-5 text-xs tabular-nums text-zinc-400">
            <a href={gymInfo.phones[0].tel} className="hover:text-white">
              {gymInfo.phones[0].raw}
            </a>
            <a href={gymInfo.phones[1].tel} className="hover:text-white">
              {gymInfo.phones[1].raw}
            </a>
          </div>

          <Link
            to="/#membership"
            onClick={(e) => handleSectionNavigation(e, "membership")}
            className="mt-5 block w-full bg-orange-500 py-3.5 text-center text-xs font-semibold uppercase tracking-[0.18em] text-[#08080A]"
          >
            Join Now
          </Link>
        </div>
      )}
    </header>
  );
};

export default Navbar;
