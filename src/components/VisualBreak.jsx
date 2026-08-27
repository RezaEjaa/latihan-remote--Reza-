import { motion } from "framer-motion";
import { logistics } from "../assets/images";

export default function VisualBreak() {
  return (
    <section className="relative h-[60vh] min-h-[380px] overflow-hidden border-t hairline">
      <motion.img
        src={logistics}
        alt="Aktivitas bongkar muat peti kemas di area logistik"
        className="h-full w-full object-cover grayscale contrast-125"
        initial={{ scale: 1.1, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
        loading="lazy"
      />
      <div className="absolute inset-0 bg-ink-950/70" />

      <div className="container-edge absolute inset-0 flex items-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-3xl font-extrabold leading-tight text-paper-50 sm:text-4xl md:text-5xl"
        >
          MOVING GOODS.
          <br />
          CONNECTING DESTINATIONS.
        </motion.h2>
      </div>
    </section>
  );
}
