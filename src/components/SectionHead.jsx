import { motion } from "framer-motion";

export default function SectionHead({ eyebrow, title, description, eyebrowClass = "text-sauce-dark", light = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.4 }}
      transition={{ duration: 0.6, ease: "easeOut" }}
      className="flex items-end justify-between gap-8 flex-wrap mb-10"
    >
      <div>
        <div className={`font-mono uppercase tracking-widest text-xs font-bold mb-2 ${eyebrowClass}`}>
          {eyebrow}
        </div>
        <h2 className={`font-display uppercase text-[2.1rem] sm:text-[2.6rem] md:text-[3.4rem] leading-[0.95] ${light ? "text-cream" : "text-ink"}`}>
          {title}
        </h2>
      </div>
      {description && (
        <p className={`max-w-sm text-[0.98rem] leading-relaxed ${light ? "text-cream-dim" : "text-[#5b5346]"}`}>
          {description}
        </p>
      )}
    </motion.div>
  );
}
