import { motion } from "framer-motion";
import SectionHead from "./SectionHead.jsx";
import { reviews, restaurant } from "../data.js";

export default function Reviews() {
  return (
    <section className="py-24 bg-paper-2">
      <div className="max-w-6xl mx-auto px-7">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.5 }}
          className="inline-flex items-center gap-3 bg-paper border-2 border-ink rounded-full pl-3 pr-5 py-2 font-mono font-bold text-sm mb-10"
        >
          <span className="text-sauce tracking-wide">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
          {restaurant.rating} &middot; {restaurant.reviewCount} Google reviews
        </motion.div>

        <SectionHead eyebrow="Word Of Mouth" title="What the table says" />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {reviews.map((review, i) => (
            <motion.div
              key={review.who + i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="bg-paper border-2 border-ink rounded-2xl p-7"
            >
              <p className="text-[0.98rem] leading-relaxed mb-4">
                &ldquo;{review.quote}&rdquo;
              </p>
              <div className="font-mono text-xs uppercase tracking-wider text-[#5b5346]">
                {review.who}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
