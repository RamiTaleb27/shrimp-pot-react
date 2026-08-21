import { motion } from "framer-motion";
import { LogoMark } from "./Icons.jsx";
import { restaurant } from "../data.js";

const links = [
  { href: "#how", label: "How it works" },
  { href: "#catch", label: "The Catch" },
  { href: "#sauces", label: "Sauces" },
  { href: "#visit", label: "Visit" },
];

export default function Nav() {
  return (
    <motion.nav
      initial={{ y: -30, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 flex items-center justify-between px-7 py-4 bg-gradient-to-b from-charcoal-2/85 to-transparent text-cream font-mono text-[0.78rem] uppercase tracking-widest"
    >
      <a href="#top" className="flex items-center gap-2 font-display text-lg tracking-wide">
        <LogoMark className="w-[26px] h-[26px]" />
        Shrimp Pot
      </a>

      <div className="flex items-center gap-8">
        {links.map((link) => (
          <a
            key={link.href}
            href={link.href}
            className="hidden md:inline opacity-85 hover:opacity-100 transition-opacity"
          >
            {link.label}
          </a>
        ))}
        <a
          href={restaurant.directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="bg-sauce text-cream px-4 py-2 rounded-full font-bold hover:brightness-110 transition"
        >
          Get Directions
        </a>
      </div>
    </motion.nav>
  );
}
