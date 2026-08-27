import { motion } from "framer-motion";
import { PROCESS_STEPS } from "../data/content";

export default function Process() {
  return (
    <section id="proses" className="border-t hairline bg-ink-950 py-20 md:py-28">
      <div className="container-edge">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="mb-16 max-w-xl"
        >
          <span className="eyebrow">Proses</span>
          <h2 className="mt-4 text-3xl font-extrabold text-paper-50 md:text-4xl">
            HOW IT WORKS
          </h2>
        </motion.div>

        {/* Desktop: horizontal timeline */}
        <div className="hidden md:grid md:grid-cols-4 md:gap-6">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{
                duration: 0.6,
                delay: i * 0.1,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="relative pt-8"
            >
              <div className="absolute left-0 top-0 h-px w-full bg-white/15" />
              <span
                className="absolute -top-[5px] left-0 h-2.5 w-2.5 rounded-full bg-paper-50"
                aria-hidden="true"
              />
              <span className="mb-4 block text-sm font-semibold tracking-[0.2em] text-paper-100/40">
                {step.number}
              </span>
              <h3 className="mb-3 text-lg font-bold text-paper-50">
                {step.title}
              </h3>
              <p className="text-sm leading-relaxed text-paper-100/60">
                {step.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Mobile: vertical timeline */}
        <div className="flex flex-col md:hidden">
          {PROCESS_STEPS.map((step, i) => (
            <motion.div
              key={step.number}
              initial={{ opacity: 0, x: -16 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              className="relative flex gap-5 pb-10 pl-1 last:pb-0"
            >
              <div className="relative flex flex-col items-center">
                <span className="h-2.5 w-2.5 shrink-0 rounded-full bg-paper-50" />
                {i < PROCESS_STEPS.length - 1 && (
                  <span className="mt-1 w-px flex-1 bg-white/15" />
                )}
              </div>
              <div className="pb-2">
                <span className="mb-2 block text-xs font-semibold tracking-[0.2em] text-paper-100/40">
                  {step.number}
                </span>
                <h3 className="mb-2 text-base font-bold text-paper-50">
                  {step.title}
                </h3>
                <p className="text-sm leading-relaxed text-paper-100/60">
                  {step.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
