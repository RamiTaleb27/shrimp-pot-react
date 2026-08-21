import { motion } from "framer-motion";
import SectionHead from "./SectionHead.jsx";
import { extras } from "../data.js";

export default function Extras() {
  return (
    <section className="py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-7">
        <SectionHead
          eyebrow="Also On The Table"
          title="Sides & extras"
          description="Every bucket comes with your pick of sides — or build a lighter plate off the menu."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-x-4">
          {extras.map((extra, i) => (
            <motion.div
              key={extra.name}
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.4, delay: (i % 4) * 0.06 }}
              className="border-b-2 border-ink py-5 font-mono text-sm flex items-baseline justify-between gap-3"
            >
              <b className="font-body text-base font-semibold">{extra.name}</b>
              <span>{extra.tag}</span>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
