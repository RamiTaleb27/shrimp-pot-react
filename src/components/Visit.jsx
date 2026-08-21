import { motion } from "framer-motion";
import { restaurant } from "../data.js";

export default function Visit() {
  return (
    <section id="visit" className="py-28 bg-charcoal-2 text-cream">
      <div className="max-w-6xl mx-auto px-7 grid grid-cols-1 md:grid-cols-[1.1fr_0.9fr] gap-14">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6 }}
        >
          <div className="font-mono uppercase tracking-widest text-xs font-bold text-curry mb-4">
            Find The Bucket
          </div>
          <h2 className="font-display uppercase text-[2.3rem] sm:text-[3rem] md:text-[3.6rem] leading-[0.95] mb-6">
            Visit Al Nahyan
          </h2>

          <div className="text-lg text-cream-dim leading-relaxed mb-8">
            <strong className="block text-cream text-xl font-body font-bold mb-1">
              {restaurant.name}
            </strong>
            {restaurant.addressLines.map((line) => (
              <span key={line} className="block">
                {line}
              </span>
            ))}
          </div>

          <table className="font-mono text-sm w-full mb-9">
            <tbody>
              {restaurant.hours.map((h) => (
                <tr key={h.days} className="border-b border-cream/15">
                  <td className="py-2.5">{h.days}</td>
                  <td className="py-2.5 text-right text-curry">{h.time}</td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="flex gap-4 flex-wrap">
            <a
              href={restaurant.directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary-shadow inline-flex items-center gap-2 font-mono font-bold uppercase tracking-wider text-[0.82rem] px-6 py-4 rounded-full bg-sauce text-cream hover:-translate-y-0.5 active:translate-y-0.5 transition-transform"
            >
              Get Directions
            </a>
            <a
              href="#how"
              className="inline-flex items-center gap-2 font-mono font-bold uppercase tracking-wider text-[0.82rem] px-6 py-4 rounded-full border-2 border-cream text-cream hover:bg-white/10 transition-colors"
            >
              How It Works
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.6, delay: 0.15 }}
          className="bg-paper text-ink rounded-[22px] p-9 self-start"
        >
          <div className="font-display text-5xl sm:text-6xl leading-none">
            {restaurant.rating}
          </div>
          <div className="text-sauce text-lg my-2">&#9733;&#9733;&#9733;&#9733;&#9733;</div>
          <div className="font-mono text-xs text-[#5b5346] mb-7">
            From {restaurant.reviewCount} Google reviews
          </div>
          <div className="font-mono text-sm border-t-2 border-ink pt-5 space-y-1">
            <div>PRICE &nbsp;&middot;&nbsp; {restaurant.price}</div>
            <div>CUISINE &nbsp;&middot;&nbsp; {restaurant.cuisine}</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
