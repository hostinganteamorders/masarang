import Link from "next/link";
import { common } from "@/content/common";
import { site } from "@/data/site";
import { fill, fullDate } from "@/lib/format";
import { mailto } from "@/lib/mailto";
import { localePath, type Locale } from "@/lib/i18n";
import { HomeLink } from "./HomeLink";
import { Logo } from "./Logo";
import { Ph } from "./Ph";
import { Ribbon } from "./Ribbon";
import s from "./SiteFooter.module.css";

const PROGRAMS = [
  { key: "restoration", path: "/programs/restoration" },
  { key: "conservation", path: "/programs/conservation" },
  { key: "education", path: "/programs/education" },
  { key: "adopt", path: "/programs/conservation/adopt" },
] as const;

const ico = { width: 20, height: 20, viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 1.8, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": true, focusable: false } as const;

function PinIcon() {
  return (
    <svg {...ico} className={s.pin}>
      <path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21Z" />
      <circle cx="12" cy="9.5" r="2.6" />
    </svg>
  );
}
function InstagramIcon() {
  return (
    <svg {...ico}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="0.6" fill="currentColor" />
    </svg>
  );
}
function LinkedinIcon() {
  return (
    <svg {...ico}>
      <rect x="3.5" y="3.5" width="17" height="17" rx="3" />
      <path d="M8 10.5V16M8 7.9v.1M11.5 16v-5.5M11.5 13c0-1.7 1-2.5 2.3-2.5S16 11.3 16 13v3" />
    </svg>
  );
}
function MailIcon() {
  return (
    <svg {...ico}>
      <rect x="3" y="5.5" width="18" height="13" rx="2.5" />
      <path d="m4 7.5 8 6 8-6" />
    </svg>
  );
}
function WhatsappIcon() {
  return (
    <svg {...ico}>
      <path d="M4 20l1.2-4.1A8 8 0 1 1 8.3 19L4 20Z" />
      <path d="M9.2 8.8c.2 2.6 2.4 4.9 5.2 5.4l1.1-1.1-1.8-.9-.8.6c-.9-.4-1.7-1.2-2.1-2.1l.6-.8-.9-1.8-1.3.7Z" />
    </svg>
  );
}

export function SiteFooter({ locale }: { locale: Locale }) {
  const c = common[locale];
  const year = site.lastUpdated.slice(0, 4);
  const waDigits = site.whatsapp.v.replace(/\D/g, "");

  return (
    <footer className={`${s.footer} on-dark`}>
      <div className={`container ${s.top}`}>
        <div className={s.brandCol}>
          <HomeLink href={localePath(locale)} className={s.brand} aria-label={c.nav.homeLabel}>
            <Logo className={s.logo} />
          </HomeLink>
          <p className={s.tagline}>{c.footer.tagline}</p>
        </div>

        <nav aria-label={c.footer.programs}>
          <p className={s.colTitle}>{c.footer.programs}</p>
          <ul className={s.list}>
            {PROGRAMS.map(({ key, path }) => (
              <li key={key}>
                <Link href={localePath(locale, path)}>{c.nav[key]}</Link>
              </li>
            ))}
            <li>
              <Link href={localePath(locale, "/support")}>{c.footer.support}</Link>
            </li>
          </ul>
        </nav>

        <div>
          <p className={s.colTitle}>{c.footer.contact}</p>
          <address className={s.address}>
            <Logo className={s.contactLogo} />
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address[locale])}`}
              target="_blank"
              rel="noopener noreferrer"
              className={s.where}
            >
              <PinIcon />
              <span>
                {site.address[locale]}
                <span className="sr-only"> ({c.footer.mapLabel}, {c.externalNote})</span>
              </span>
            </a>
            <span>{site.email.v}</span>
          </address>
          <p className={s.colTitle} style={{ marginTop: "1.25rem" }}>
            {c.footer.social}
          </p>
          <ul className={s.icons}>
            <li>
              <a href={site.social.instagram} target="_blank" rel="noopener noreferrer" className={s.icon} aria-label={`Instagram ${site.social.instagramHandle} (${c.externalNote})`} title={`Instagram ${site.social.instagramHandle}`}>
                <InstagramIcon />
              </a>
            </li>
            {site.social.linkedin && (
              <li>
                <a href={site.social.linkedin} target="_blank" rel="noopener noreferrer" className={s.icon} aria-label={`LinkedIn ${site.social.linkedinName} (${c.externalNote})`} title={`LinkedIn ${site.social.linkedinName}`}>
                  <LinkedinIcon />
                </a>
              </li>
            )}
            <li>
              <a href={mailto(locale, "contact")} className={s.icon} aria-label={c.footer.emailUs} title={c.footer.emailUs}>
                <MailIcon />
              </a>
            </li>
            {!site.whatsapp.ph && waDigits.length >= 8 && (
              <li>
                <a href={`https://wa.me/${waDigits}`} target="_blank" rel="noopener noreferrer" className={s.icon} aria-label={`${c.footer.whatsappUs} (${c.externalNote})`} title={c.footer.whatsappUs}>
                  <WhatsappIcon />
                </a>
              </li>
            )}
          </ul>
          <p className={s.colTitle} style={{ marginTop: "1.25rem" }}>
            {c.footer.network}
          </p>
          <ul className={s.list}>
            <li>
              <a href="https://masarang.eu/" target="_blank" rel="noopener noreferrer">
                Masarang International
                <span className="sr-only"> ({c.externalNote})</span>
              </a>
            </li>
          </ul>
        </div>
      </div>

      <Ribbon height={10} />

      <div className={`container ${s.bottom}`}>
        <span>
          {fill(c.footer.rights, { year })} · {c.footer.legal} · NPWP {site.legal.npwp} · <Ph on>{c.footer.privacy}</Ph>
        </span>
        <span>{fill(c.footer.lastUpdated, { date: fullDate(site.lastUpdated, locale) })}</span>
      </div>
    </footer>
  );
}
