import { motion } from "framer-motion";
import SectionHead from "./SectionHead.jsx";
import { sauces } from "../data.js";

export default function Sauces() {
  return (
    <section id="sauces" className="py-24 bg-charcoal">
      <div className="max-w-6xl mx-auto px-7">
        <SectionHead
          eyebrow="Choose Your Heat"
          eyebrowClass="text-curry"
          light
          title={
            <>
              Four sauces,
              <br />
              one bucket
            </>
          }
          description="Everything is tossed fresh to order. Go bold with the house blend, or keep it easy with lemon butter."
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
          {sauces.map((sauce, i) => (
            <motion.div
              key={sauce.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              whileHover={{ scale: 1.03 }}
              className="relative overflow-hidden rounded-[20px] min-h-[210px] flex flex-col justify-end p-6 pt-8"
              style={{
                background: `linear-gradient(160deg, ${sauce.from}, ${sauce.to})`,
              }}
            >
              <div
                className="absolute top-3.5 right-3.5 w-16 h-16 rounded-full"
                style={{ background: sauce.blob }}
              />
              <h3 className="relative text-xl font-display uppercase mb-1 text-charcoal-2">
                {sauce.name}
              </h3>
              <p className="relative text-sm leading-snug text-charcoal-2/75">
                {sauce.body}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
