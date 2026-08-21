import { motion } from "framer-motion";
import SectionHead from "./SectionHead.jsx";
import { steps } from "../data.js";

export default function Steps() {
  return (
    <section id="how" className="py-24 bg-paper">
      <div className="max-w-6xl mx-auto px-7">
        <SectionHead
          eyebrow="The Ritual"
          title={
            <>
              Four moves to
              <br />
              the mess
            </>
          }
          description="Every table follows the same order. It's the whole point — a bucket, a sauce, a spice level, and no plates in sight."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 border-t-2 border-ink">
          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.4 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ backgroundColor: "#E6D9BE" }}
              className={`p-8 pb-9 border-b-2 border-ink md:border-r-2 last:md:border-r-0 ${
                i % 2 === 0 ? "sm:border-r-2" : ""
              }`}
            >
              <span className="block font-mono text-sm font-bold text-sauce mb-4">
                {step.num}
              </span>
              <h3 className="text-2xl font-display uppercase mb-2 tracking-wide">
                {step.title}
              </h3>
              <p className="text-sm text-[#5b5346] leading-relaxed">{step.body}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
