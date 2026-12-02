import type { Metadata } from "next";
import Link from "next/link";
import { BankCard } from "@/components/BankCard";
import { GiveBand } from "@/components/GiveBand";
import { GivingCards } from "@/components/GivingCards";
import { NewsletterBand } from "@/components/NewsletterBand";
import { MailButton } from "@/components/MailButton";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { Ph } from "@/components/Ph";
import { Pillars } from "@/components/Pillars";
import { SectionHead } from "@/components/SectionHead";
import { Split } from "@/components/Split";
import { supportCopy } from "@/content/support";
import { sponsorFrom } from "@/data/organisation";
import { photos } from "@/data/photos";
import { features, site } from "@/data/site";
import { idrAuto } from "@/lib/format";
import { localePath } from "@/lib/i18n";
import { resolveLocale } from "@/lib/locale";
import { fillNode } from "@/lib/node";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({ params }: PageProps<"/[locale]/support">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/support", supportCopy[locale].meta);
}

export default async function SupportPage({ params }: PageProps<"/[locale]/support">) {
  const locale = await resolveLocale(params);
  const t = supportCopy[locale];
  const waDigits = site.whatsapp.v.replace(/\D/g, "");
  const qris = photos.qris;
  const colors = ["var(--restoration)", "var(--conservation)", "var(--education)"];

  return (
    <>
      <PageHero
        locale={locale}
        accent="education"
        seed={15}
        title={t.hero.title}
        lede={t.hero.lede}
      />


      {/* Pilih tujuan donasi */}
      <section className="section on-light" aria-labelledby="ways-title">
        <div className="container">
          <SectionHead id="ways-title" title={t.ways.title} />
          <GivingCards locale={locale} />
        </div>
      </section>

      {/* Sponsor satwa */}
      <GiveBand
        locale={locale}
        tone="forest"
        amount={sponsorFrom.v}
        ph={sponsorFrom.ph}
        title={t.sponsor.title}
        body={fillNode(t.sponsor.body, {
          amount: <Ph on={sponsorFrom.ph}>{idrAuto(sponsorFrom.v, locale)}</Ph>,
        })}
        href={localePath(locale, "/get-involved/adopt")}
        cta={t.sponsor.cta}
      />

      {/* Donasi: QRIS atau transfer bank */}
      <section className="section on-soft" id="donate" aria-labelledby="donate-title">
        <div className="container">
          <SectionHead id="donate-title" title={t.donate.title} lede={t.donate.lede} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 20rem), 1fr))", gap: "clamp(1.25rem, 3vw, 2rem)", alignItems: "start" }}>
            <div style={{ display: "grid", gap: "1rem", alignContent: "start" }}>
              <h3>{t.donate.qris.title}</h3>
              <p style={{ color: "var(--muted)" }}>{t.donate.qris.body}</p>
              {qris.key.startsWith("cms:") ? (
                <div style={{ maxWidth: "22rem" }}>
                  <Photo pic={qris} locale={locale} ratio={`${qris.w} / ${qris.h}`} sizes="(max-width: 800px) 90vw, 350px" />
                </div>
              ) : (
                <p className="btn btn--ghost" aria-disabled="true" style={{ justifySelf: "start" }}>
                  <Ph on>{t.donate.qris.soon}</Ph>
                </p>
              )}
            </div>
            <div id="bank" style={{ display: "grid", gap: "1rem", alignContent: "start" }}>
              <h3>{t.bank.title}</h3>
              <p style={{ color: "var(--muted)" }}>{t.bank.lede}</p>
              <BankCard locale={locale} />
            </div>
          </div>
          <div style={{ display: "grid", gap: "0.75rem", marginTop: "clamp(2rem, 4vw, 3rem)", justifyItems: "start" }}>
            <h3>{t.bank.tell.title}</h3>
            <p style={{ maxWidth: "36rem", color: "var(--muted)" }}>{t.bank.tell.body}</p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
              {waDigits.length >= 8 ? (
                <a
                  href={`https://wa.me/${waDigits}?text=${encodeURIComponent(t.bank.tell.wa.message)}`}
                  className="btn"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {t.bank.tell.wa.cta}
                </a>
              ) : (
                <span className="btn btn--ghost" aria-disabled="true">
                  <Ph on>{t.bank.tell.wa.soon}</Ph>
                </span>
              )}
              <MailButton locale={locale} mail="donation" ghost>
                {t.bank.tell.cta}
              </MailButton>
            </div>
          </div>
        </div>
      </section>

      {/* Yang Anda terima kembali */}
      <section className="section on-light" aria-labelledby="back-title">
        <div className="container">
          <SectionHead id="back-title" title={t.back.title} />
          <Pillars
            items={t.back.items.map((item, i) => ({
              id: item.title,
              title: item.title,
              body: item.body,
              color: colors[i % colors.length],
            }))}
          />
          {features.transparency && (
            <p style={{ marginTop: "2.25rem" }}>
              <Link href={localePath(locale, "/transparency")} className="btn btn--ghost">
                {t.back.cta}
              </Link>
            </p>
          )}
        </div>
      </section>

      {/* Perusahaan dan pemberi hibah */}
      <section className="section on-dark" aria-labelledby="partners-title">
        <div className="container">
          <Split
            ratio="1-1"
            align="center"
            left={
              <h2 id="partners-title" className="title-md">
                {t.partners.title}
              </h2>
            }
            right={
              <div style={{ display: "grid", gap: "1.25rem", justifyItems: "start" }}>
                <p className="lede">{t.partners.body}</p>
                <MailButton locale={locale} mail="partner">
                  {t.partners.cta}
                </MailButton>
              </div>
            }
          />
        </div>
      </section>

      <NewsletterBand locale={locale} />
    </>
  );
}
