import { Facebook, Instagram, Phone } from "lucide-react";
import { NAV_LINKS, WHATSAPP_DISPLAY, WHATSAPP_LINK } from "../data/content";

export default function Footer() {
  return (
    <footer className="border-t hairline bg-ink-950 pt-16 pb-8">
      <div className="container-edge">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-4 md:gap-6">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <span className="grid h-9 w-9 place-items-center border border-white/25 text-sm font-extrabold text-paper-50 font-display">
                NX
              </span>
              <span className="text-xs font-semibold tracking-[0.2em] text-paper-100 font-display">
                NEO GLOBAL EXPRESS
              </span>
            </div>
            <p className="text-sm text-paper-100/50">Sea &amp; Air Freight</p>
          </div>

          <div>
            <span className="eyebrow mb-4 block">Navigasi</span>
            <ul className="flex flex-col gap-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-paper-100/60 transition-colors hover:text-paper-50"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <span className="eyebrow mb-4 block">Kontak</span>
            <a
              href={WHATSAPP_LINK}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm text-paper-100/60 transition-colors hover:text-paper-50"
            >
              <Phone size={14} />
              {WHATSAPP_DISPLAY}
            </a>
          </div>

          <div>
            <span className="eyebrow mb-4 block">Sosial Media</span>
            <div className="flex items-center gap-3">
              <a
                href="#"
                aria-label="Facebook Neo Global Express"
                className="grid h-9 w-9 place-items-center border border-white/15 text-paper-100/70 transition-colors hover:border-white/40 hover:text-paper-50"
              >
                <Facebook size={15} />
              </a>
              <span
                aria-label="Instagram belum terverifikasi"
                title="Instagram belum terverifikasi"
                className="grid h-9 w-9 place-items-center border border-white/10 text-paper-100/30"
              >
                <Instagram size={15} />
              </span>
            </div>
            <p className="mt-2 text-xs text-paper-100/35">Facebook — Neo Global Express</p>
          </div>
        </div>

        <div className="mt-14 border-t hairline pt-6">
          <p className="text-xs leading-relaxed text-paper-100/40">
            Website Demo — Konsep untuk Neo Global Express.
            <br />
            Bukan website resmi.
          </p>
          <p className="mt-3 text-xs text-paper-100/30">
            © 2026 Neo Global Express Concept.
          </p>
        </div>
      </div>
    </footer>
  );
}
