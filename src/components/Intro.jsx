import { motion } from "framer-motion";

export default function Intro() {
  return (
    <section className="border-t hairline bg-ink-950 py-20 md:py-28">
      <div className="container-edge grid grid-cols-1 gap-8 md:grid-cols-12 md:gap-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-5"
        >
          <span className="eyebrow">Tentang Layanan</span>
          <h2 className="mt-4 text-3xl font-extrabold leading-tight text-paper-50 md:text-4xl">
            PENGIRIMAN
            <br />
            YANG TERARAH
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="md:col-span-6 md:col-start-7"
        >
          <p className="text-lg leading-relaxed text-paper-100/70 md:text-xl">
            Neo Global Express melayani kebutuhan pengiriman barang melalui
            jalur laut dan udara, dengan tujuan berbagai wilayah Indonesia
            Timur.
          </p>
        </motion.div>
      </div>
    </section>
  );
}
