import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";
import type { Pic } from "@/data/photos";
import type { Locale } from "@/lib/i18n";
import { Photo } from "./Photo";
import s from "./LinkCards.module.css";

export type LinkCard = { id: string; title: string; body: ReactNode; href: string; cta: string; /** Warna garis atas, mis. warna program. */ color?: string; /** Foto sampul kartu (opsional). */ photo?: Pic };

/** Kartu yang seluruhnya bisa diklik (tautan ada di judul). Garis atas berganti warna program. */
export function LinkCards({ items, locale }: { items: LinkCard[]; locale?: Locale }) {
  return (
    <ul className={s.cards}>
      {items.map((c) => (
        <li key={c.id} className={s.card} style={c.color ? ({ ["--c" as string]: c.color } as CSSProperties) : undefined}>
          {c.photo && locale && (
            <Photo pic={c.photo} locale={locale} ratio="16 / 10" zoom={false} sizes="(max-width: 52rem) 90vw, 22rem" className={s.photo} />
          )}
          <h3 className={s.title}>
            <Link href={c.href} className={s.link}>
              {c.title}
            </Link>
          </h3>
          <p className={s.body}>{c.body}</p>
          <span className={s.more} aria-hidden="true">
            {c.cta}
          </span>
        </li>
      ))}
    </ul>
  );
}
