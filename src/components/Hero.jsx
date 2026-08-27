import { motion } from "framer-motion";
import { MessageCircle, ArrowDown } from "lucide-react";
import { WHATSAPP_LINK } from "../data/content";
import { heroCargo } from "../assets/images";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  show: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.7, delay: i * 0.12, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="home"
      className="relative overflow-hidden bg-ink-950 pt-32 pb-20 md:pt-40 md:pb-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,245,245,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,245,245,1) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      <div className="container-edge relative grid grid-cols-1 items-center gap-14 md:grid-cols-2 md:gap-10">
        <div>
          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={0}
            className="eyebrow mb-6"
          >
            Neo Global Express
          </motion.p>

          <motion.h1
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={1}
            className="text-[13vw] leading-[0.92] font-extrabold text-paper-50 sm:text-6xl md:text-6xl lg:text-7xl"
          >
            SEA &amp; AIR
            <br />
            FREIGHT
          </motion.h1>

          <motion.p
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={2}
            className="mt-7 max-w-md text-base leading-relaxed text-paper-100/70"
          >
            Solusi pengiriman barang dari Jakarta dan Surabaya menuju berbagai
            wilayah Indonesia Timur.
          </motion.p>

          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="show"
            custom={3}
            className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center"
          >
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 bg-paper-50 px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-ink-950 transition-transform duration-200 hover:-translate-y-0.5"
            >
              <MessageCircle size={16} strokeWidth={2.25} />
              Hubungi via WhatsApp
            </a>
            <a
              href="#layanan"
              className="inline-flex items-center justify-center gap-2 border border-white/25 px-7 py-4 text-xs font-semibold tracking-[0.14em] uppercase text-paper-100 transition-colors hover:border-white/60"
            >
              Lihat Layanan
              <ArrowDown size={14} />
            </a>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 1.05 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: [0.22, 1, 0.36, 1] }}
          className="relative aspect-[4/5] w-full overflow-hidden border border-white/10 md:aspect-[3/4]"
        >
          <img
            src={heroCargo}
            alt="Kapal kargo membawa peti kemas di pelabuhan"
            className="h-full w-full object-cover grayscale contrast-125"
            loading="eager"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-ink-950/80 via-ink-950/10 to-transparent" />
          <div className="absolute inset-x-0 bottom-0 flex items-center justify-between border-t border-white/15 bg-ink-950/70 px-5 py-3 backdrop-blur-sm">
            <span className="text-[11px] tracking-[0.2em] text-paper-100/70 uppercase">
              Freight &amp; Logistics
            </span>
            <span className="text-[11px] tracking-[0.2em] text-paper-100/70 uppercase">
              Demo Visual
            </span>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
