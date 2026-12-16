import { Link, useLocation, useNavigate } from "react-router-dom";
import { ArrowUpRight } from "lucide-react";
import BrandMark from "./BrandMark";
import { getWhatsAppUrl, gymInfo } from "../data/gymData";

const footerLinks = [
  { name: "Home", sectionId: "home", path: "/" },
  { name: "About", sectionId: "about", path: "/about" },
  { name: "Programs", sectionId: "programs", path: "/programs" },
  { name: "Trainers", sectionId: "trainers", path: "/trainers" },
  { name: "Membership", sectionId: "membership", path: "/membership" },
  { name: "Gallery", sectionId: "gallery", path: "/gallery" },
  { name: "Contact", sectionId: "contact", path: "/contact" },
];

const Footer = () => {
  const location = useLocation();
  const navigate = useNavigate();

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    if (location.pathname === "/") {
      const target = document.getElementById(item.sectionId);
      if (target) {
        target.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
    }
    navigate(`/#${item.sectionId}`);
  };

  return (
    <footer className="border-t border-white/10 bg-[#08080A] text-zinc-400">
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <BrandMark />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400">
              Strength training, weight training, cardio, and personal coaching
              in Utai, Chhattisgarh.
            </p>
            <div className="mt-6 flex flex-wrap gap-6 text-xs font-semibold uppercase tracking-[0.16em]">
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-orange-500 hover:text-orange-400"
              >
                <span>WhatsApp Desk</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
              <a
                href={gymInfo.mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-300 hover:text-white"
              >
                <span>Google Maps</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Navigate
            </p>
            <ul className="mt-4 grid grid-cols-2 gap-y-2.5 gap-x-4 md:grid-cols-1">
              {footerLinks.map((link) => (
                <li key={link.name}>
                  <Link
                    to={link.path}
                    onClick={(e) => handleLinkClick(e, link)}
                    className="text-sm text-zinc-300 transition-colors hover:text-orange-500"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
              Gym Address &amp; Desk
            </p>
            <p className="mt-4 text-sm leading-relaxed text-zinc-300">
              {gymInfo.address}
            </p>
            <div className="mt-4 flex flex-wrap gap-x-6 gap-y-2 tabular-nums">
              {gymInfo.phones.map((phone) => (
                <a
                  key={phone.raw}
                  href={phone.tel}
                  className="text-sm font-medium text-white transition-colors hover:text-orange-500"
                >
                  {phone.raw}
                </a>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-14 flex flex-col justify-between gap-3 border-t border-white/10 pt-6 text-xs text-zinc-500 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {gymInfo.name}. All rights reserved.
          </p>
          <p>College Colony, Utai, Chhattisgarh</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
