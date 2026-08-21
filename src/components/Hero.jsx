import { motion, useReducedMotion } from "framer-motion";
import { BucketIcon } from "./Icons.jsx";

const spillShapes = [
  {
    key: "shrimp",
    delay: 0.9,
    r0: -30,
    r1: -8,
    el: (
      <path
        d="M120 130c8-16 26-24 40-14 10 7 8 20-2 26-14 8-30 4-38-12z"
        fill="#D8432B"
      />
    ),
  },
  {
    key: "crab",
    delay: 1.05,
    r0: 20,
    r1: 2,
    el: (
      <path
        d="M260 150c-18-4-30 4-30 16 0 14 16 20 32 16 6 10 20 12 28 4 10-8 8-22-4-28 6-8 2-18-8-18-6 0-12 4-18 10z"
        fill="#B3341F"
      />
    ),
  },
  {
    key: "mussel",
    delay: 1.15,
    r0: -15,
    r1: 6,
    el: <ellipse cx="360" cy="160" rx="20" ry="13" fill="#1C1712" />,
  },
  {
    key: "lobster",
    delay: 1.25,
    r0: 25,
    r1: -4,
    el: (
      <path
        d="M430 140c10-14 30-18 42-6 8 8 4 20-8 24-16 6-34-2-34-18z"
        fill="#E3A72E"
      />
    ),
  },
  {
    key: "corn",
    delay: 1.35,
    r0: -10,
    r1: 10,
    el: <ellipse cx="520" cy="150" rx="14" ry="24" fill="#E3A72E" />,
  },
  {
    key: "shell1",
    delay: 1.4,
    r0: 0,
    r1: 0,
    el: <circle cx="200" cy="175" r="7" fill="#F2B6A0" />,
  },
  {
    key: "shell2",
    delay: 1.45,
    r0: 0,
    r1: 0,
    el: <circle cx="490" cy="180" r="6" fill="#F2B6A0" />,
  },
  {
    key: "shell3",
    delay: 1.5,
    r0: 0,
    r1: 0,
    el: <circle cx="310" cy="185" r="5" fill="#D8432B" />,
  },
];

export default function Hero() {
  const reduceMotion = useReducedMotion();

  return (
    <header
      id="top"
      className="relative overflow-hidden bg-charcoal text-cream pt-36 pb-0"
    >
      {/* ambient glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 20% -10%, rgba(216,67,43,0.18), transparent 55%), radial-gradient(ellipse at 85% 10%, rgba(227,167,46,0.10), transparent 50%)",
        }}
      />
      <div className="dot-grid pointer-events-none absolute inset-0" />

      <div className="relative z-10 max-w-3xl mx-auto text-center px-6 pb-12">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-center gap-3 mb-4 text-curry font-mono text-xs uppercase tracking-[0.18em] font-bold"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-curry" />
          Al Nahyan &middot; Abu Dhabi
          <span className="w-1.5 h-1.5 rounded-full bg-curry" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: "easeOut" }}
          className="font-display uppercase leading-[0.95] text-cream text-outline-sauce text-[3.4rem] sm:text-[5.2rem] md:text-[7.2rem]"
        >
          Shrimp
          <br />
          Pot
        </motion.h1>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.35 }}
          className="font-mono text-sm uppercase tracking-[0.15em] text-shell mt-4"
        >
          No plates. No cutlery. Just the catch.
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.45 }}
          className="text-lg text-cream-dim max-w-md mx-auto mt-6 mb-10 leading-relaxed"
        >
          Steamed seafood tossed in your choice of sauce and poured straight
          onto the table. Pick your catch, pick your heat, and dig in with
          your hands.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="flex gap-4 justify-center flex-wrap"
        >
          <a
            href="#catch"
            className="btn-primary-shadow inline-flex items-center gap-2 font-mono font-bold uppercase tracking-wider text-[0.82rem] px-6 py-4 rounded-full bg-sauce text-cream hover:-translate-y-0.5 active:translate-y-0.5 transition-transform"
          >
            See The Catch
          </a>
          <a
            href="#visit"
            className="inline-flex items-center gap-2 font-mono font-bold uppercase tracking-wider text-[0.82rem] px-6 py-4 rounded-full border-2 border-cream text-cream hover:bg-white/10 transition-colors"
          >
            Get Directions
          </a>
        </motion.div>
      </div>

      {/* pour stage */}
      <div className="relative z-10 h-[min(46vw,360px)]">
        <motion.svg
          viewBox="0 0 120 120"
          className="absolute left-1/2 top-[-14px] w-[min(20vw,150px)]"
          style={{ transformOrigin: "18% 30%" }}
          initial={{ x: "-50%", rotate: 0 }}
          animate={
            reduceMotion
              ? { x: "-50%", rotate: -58 }
              : { x: "-50%", rotate: -58 }
          }
          transition={{
            duration: reduceMotion ? 0 : 0.9,
            delay: reduceMotion ? 0 : 0.5,
            ease: [0.3, 1.4, 0.6, 1],
          }}
        >
          <BucketIcon className="w-full h-full" />
        </motion.svg>

        <svg
          viewBox="0 0 640 220"
          className="absolute left-1/2 top-5 w-[min(70vw,640px)] -translate-x-1/2"
          aria-hidden="true"
        >
          {spillShapes.map((s) => (
            <motion.g
              key={s.key}
              initial={
                reduceMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 0,
                      y: -26,
                      scale: 0.6,
                      rotate: s.r0,
                    }
              }
              animate={{ opacity: 1, y: 0, scale: 1, rotate: s.r1 }}
              transition={{
                duration: reduceMotion ? 0 : 0.6,
                delay: reduceMotion ? 0 : s.delay,
                ease: [0.2, 1.5, 0.4, 1],
              }}
            >
              {s.el}
            </motion.g>
          ))}
        </svg>
      </div>

      <div className="torn-edge relative h-16 -mt-px bg-paper" />
    </header>
  );
}
