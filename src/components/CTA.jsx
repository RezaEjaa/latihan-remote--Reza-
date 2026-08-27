import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { WHATSAPP_LINK } from "../data/content";

export default function CTA() {
  return (
    <section id="kontak" className="border-t hairline bg-[#0A0A0A] py-24 md:py-32">
      <div className="container-edge flex flex-col items-start gap-8">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="text-4xl font-extrabold leading-[1.05] text-paper-50 sm:text-5xl md:text-6xl"
        >
          BUTUH INFORMASI
          <br />
          PENGIRIMAN?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-md text-base leading-relaxed text-paper-100/65"
        >
          Hubungi Neo Global Express untuk mendiskusikan kebutuhan pengiriman
          barang Anda.
        </motion.p>

        <motion.a
          href={WHATSAPP_LINK}
          target="_blank"
          rel="noopener noreferrer"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="inline-flex items-center gap-3 bg-signal-500 px-8 py-4 text-xs font-semibold tracking-[0.16em] uppercase text-ink-950 transition-transform duration-200 hover:-translate-y-0.5"
        >
          <MessageCircle size={18} strokeWidth={2.25} />
          Konsultasi via WhatsApp
        </motion.a>
      </div>
    </section>
  );
}
