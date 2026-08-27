import { motion } from "framer-motion";
import { Ship, Plane, Truck, Container } from "lucide-react";
import { SERVICES } from "../data/content";

const ICONS = { Ship, Plane, Truck, Container };

export default function Services() {
  return (
    <section id="layanan" className="border-t hairline bg-ink-950 py-20 md:py-28">
      <div className="container-edge">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-14 max-w-xl"
        >
          <span className="eyebrow">Layanan</span>
          <h2 className="mt-4 text-3xl font-extrabold text-paper-50 md:text-4xl">
            OUR SERVICES
          </h2>
          <p className="mt-4 text-base text-paper-100/65">
            Pilihan layanan pengiriman untuk kebutuhan distribusi barang.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-px overflow-hidden border hairline bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, i) => {
            const Icon = ICONS[service.icon];
            return (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{
                  duration: 0.6,
                  delay: i * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="group relative flex flex-col justify-between bg-ink-950 p-7 transition-colors duration-300 hover:bg-ink-800 min-h-[220px]"
              >
                <span className="text-xs font-semibold tracking-[0.2em] text-paper-100/35">
                  0{i + 1}
                </span>
                <div>
                  <Icon
                    size={26}
                    strokeWidth={1.5}
                    className="mb-5 text-paper-50 transition-transform duration-300 group-hover:-translate-y-1"
                  />
                  <h3 className="mb-2 text-lg font-bold tracking-tight text-paper-50">
                    {service.title.toUpperCase()}
                  </h3>
                  <p className="text-sm leading-relaxed text-paper-100/60">
                    {service.description}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
