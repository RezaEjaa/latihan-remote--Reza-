import { motion } from "framer-motion";
import { ORIGINS, DESTINATIONS } from "../data/content";

export default function Coverage() {
  return (
    <section
      id="area-pengiriman"
      className="relative overflow-hidden border-t hairline bg-ink-900 py-20 md:py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(245,245,245,1) 1px, transparent 1px), linear-gradient(90deg, rgba(245,245,245,1) 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
      />

      <div className="container-edge relative">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 max-w-xl"
        >
          <span className="eyebrow">Area Pengiriman</span>
          <h2 className="mt-4 text-3xl font-extrabold text-paper-50 md:text-4xl">
            REACHING EASTERN
            <br />
            INDONESIA
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 items-center gap-10 md:grid-cols-[1fr_auto_1fr] md:gap-4">
          {/* FROM manifest block */}
          <ManifestBlock
            label="From"
            items={ORIGINS}
            align="md:text-right md:items-end"
          />

          {/* Connector */}
          <RouteConnector />

          {/* TO manifest block */}
          <ManifestBlock label="To" items={DESTINATIONS} align="items-start" />
        </div>
      </div>
    </section>
  );
}

function ManifestBlock({ label, items, align }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className={`flex flex-col gap-4 ${align}`}
    >
      <span className="eyebrow">{label}</span>
      <ul className="flex flex-col gap-3">
        {items.map((item) => (
          <li
            key={item}
            className="text-2xl font-extrabold tracking-tight text-paper-50 sm:text-3xl"
          >
            {item}
          </li>
        ))}
      </ul>
    </motion.div>
  );
}

function RouteConnector() {
  return (
    <div className="relative mx-auto flex h-40 w-full items-center justify-center md:h-56 md:w-40">
      <svg
        viewBox="0 0 160 160"
        className="h-full w-full md:rotate-0 rotate-90"
        aria-hidden="true"
      >
        <circle cx="20" cy="80" r="4" fill="#F5F5F5" fillOpacity="0.7" />
        <circle cx="140" cy="80" r="4" fill="#F5F5F5" fillOpacity="0.7" />
        <motion.path
          d="M24 80 H136"
          stroke="#F5F5F5"
          strokeOpacity="0.35"
          strokeWidth="1.5"
          strokeDasharray="6 6"
          fill="none"
          initial={{ pathLength: 0 }}
          whileInView={{ pathLength: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, ease: "easeInOut" }}
        />
        <motion.path
          d="M126 72 L140 80 L126 88"
          stroke="#F5F5F5"
          strokeOpacity="0.7"
          strokeWidth="1.5"
          fill="none"
          strokeLinecap="round"
          strokeLinejoin="round"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.4, delay: 1 }}
        />
      </svg>
    </div>
  );
}
