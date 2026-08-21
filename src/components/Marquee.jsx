import { motion } from "framer-motion";

const items = [
  "500G / 1KG / 2KG BUCKETS",
  "HOUSE · CURRY · LEMON BUTTER · BBQ",
  "OPEN DAILY FROM NOON",
];

export default function Marquee() {
  const track = [...items, ...items];

  return (
    <div className="bg-sauce text-cream font-mono font-bold text-sm tracking-wider uppercase overflow-hidden py-3">
      <motion.div
        className="flex whitespace-nowrap"
        animate={{ x: ["0%", "-50%"] }}
        transition={{ duration: 26, ease: "linear", repeat: Infinity }}
      >
        {track.map((item, i) => (
          <span key={i} className="mx-6 flex items-center gap-6">
            {item} <span aria-hidden="true">&#9670;</span>
          </span>
        ))}
      </motion.div>
    </div>
  );
}
