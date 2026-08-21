import { motion } from "framer-motion";
import SectionHead from "./SectionHead.jsx";
import { CatchIcon } from "./Icons.jsx";
import { catchItems } from "../data.js";

export default function CatchSection() {
  return (
    <section id="catch" className="py-24 bg-paper-2">
      <div className="max-w-6xl mx-auto px-7">
        <SectionHead
          eyebrow="On The Menu"
          title="The Catch"
          description="Six ways into the bucket. Mix and match, or go all in on one."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
          {catchItems.map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: (i % 3) * 0.08 }}
              whileHover={{ y: -6, rotate: -0.6 }}
              className="bg-paper border-2 border-ink rounded-2xl p-7 transition-shadow hover:shadow-[6px_8px_0_#1C1712]"
            >
              <CatchIcon name={item.icon} className="w-11 h-11 text-sauce mb-4" />
              <h3 className="text-xl font-display uppercase tracking-wide mb-1.5">
                {item.title}
              </h3>
              <p className="text-sm text-[#5b5346] leading-relaxed">{item.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
