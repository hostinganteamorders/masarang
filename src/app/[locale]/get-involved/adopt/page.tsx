import type { Metadata } from "next";
import { MailButton } from "@/components/MailButton";
import { NewsletterBand } from "@/components/NewsletterBand";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { SectionHead } from "@/components/SectionHead";
import { Steps } from "@/components/Steps";
import { adoptPlanCopy } from "@/content/adoptplan";
import { common } from "@/content/common";
import {
  adoptAnimals,
  adoptGroupOrder,
  adoptPackageOrder,
  adoptPrices,
  lowestPrice,
  lowestPriceAll,
  perMonth,
  type AdoptGroup,
} from "@/data/adoption";
import { catalog } from "@/data/photo-catalog";
import { site } from "@/data/site";
import { fill, idr } from "@/lib/format";
import { localePath } from "@/lib/i18n";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";
import s from "@/components/Adoption.module.css";
import { photos } from "@/data/photos";

export async function generateMetadata({ params }: PageProps<"/[locale]/get-involved/adopt">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/get-involved/adopt", adoptPlanCopy[locale].meta);
}

export default async function AdoptPlanPage({ params }: PageProps<"/[locale]/get-involved/adopt">) {
  const locale = await resolveLocale(params);
  const t = adoptPlanCopy[locale];
  const c = common[locale];
  const form = site.adoptionForm;
  const terms = site.adoptionTerms;
  const external = { target: "_blank", rel: "noopener noreferrer" } as const;
  const lowest = idr(lowestPriceAll(), locale);
  const steps = t.how.steps.map((st) => ({ title: st.title, body: fill(st.body, { email: site.email.v }) }));
  const packageIds = [...adoptPackageOrder, "intl"] as const;

  return (
    <>
      <PageHero
        locale={locale}
        accent="conservation"
        seed={21}
        image={photos.heroes.tasikoki}
        crumbs={[{ text: c.nav.involved, href: localePath(locale, "/get-involved") }, { text: c.nav.involvedAdopt }]}
        title={t.hero.title}
        lede={fill(t.hero.lede, { price: lowest })}
      >
        <p className={s.actions}>
          {form ? (
            <a href={form} className="btn" {...external}>
              {t.hero.adopt}
              <span className="sr-only"> ({c.externalNote})</span>
            </a>
          ) : null}
          <a href="#animals" className="btn btn--ghost">
            {t.hero.meet}
          </a>
        </p>
      </PageHero>

      {/* Apa itu adopsi simbolis */}
      <section className="section on-light" aria-labelledby="what-title">
        <div className="container">
          <div className="prose" style={{ maxWidth: "46rem" }}>
            <h2 id="what-title" className="title-md" style={{ marginBottom: "1.5rem" }}>
              {t.what.title}
            </h2>
            <p style={{ fontSize: "1.15rem" }}>{t.what.body}</p>
          </div>
        </div>
      </section>

      {/* Cara kerja: urutan nyata */}
      <section className="section on-dark" aria-labelledby="how-title">
        <div className="container">
          <SectionHead id="how-title" title={t.how.title} />
          <Steps steps={steps} />
        </div>
      </section>

      {/* Kenali satwanya */}
      <section className="section on-soft" id="animals" aria-labelledby="meet-title">
        <div className="container">
          <SectionHead id="meet-title" title={t.meet.title} lede={t.meet.lede} />
          {adoptGroupOrder.map((g) => {
            const list = adoptAnimals.filter((a) => a.group === g);
            const offered = adoptPackageOrder.filter((p) => adoptPrices[g][p] !== undefined);
            return (
              <div key={g} className={s.group} data-group={g}>
                <h3 className={s.groupTitle}>{t.meet.groups[g]}</h3>
                <ul className={s.animals}>
                  {list.map((a) => {
                    const name = a.name[locale];
                    return (
                      <li key={a.id} className={s.animal}>
                        {a.photo ? (
                          <Photo pic={{ key: a.photo, ...catalog[a.photo] }} locale={locale} ratio="4 / 3" sizes="(max-width: 38rem) 90vw, 280px" />
                        ) : (
                          <div className={s.photo}>{t.meet.card.noPhoto}</div>
                        )}
                        <div className={s.body}>
                          <h4 className={s.name}>{name}</h4>
                          <p className={s.species}>{a.species[locale]}</p>
                          <p className={`${s.species} ${s.latin}`}>{a.latin}</p>
                          {a.pair ? <span className={s.tag}>{t.meet.card.pair}</span> : null}
                          {a.pending ? <span className={s.tag}>{t.meet.card.pending}</span> : null}
                          {a.iucn || a.arrived ? (
                            <dl className={s.facts}>
                              {a.iucn ? (
                                <div>
                                  <dt>{t.meet.card.iucn}</dt>
                                  <dd>{a.iucn}</dd>
                                </div>
                              ) : null}
                              {a.arrived ? (
                                <div>
                                  <dt>{t.meet.card.arrived}</dt>
                                  <dd>{a.arrived}</dd>
                                </div>
                              ) : null}
                            </dl>
                          ) : null}
                          {a.story ? <p>{a.story[locale]}</p> : null}
                          <p className={s.price}>{fill(t.meet.card.from, { price: idr(lowestPrice(g), locale) })}</p>
                          <p className={s.species}>
                            {t.meet.card.packages}: {offered.map((p) => t.packages.names[p]).join(" · ")}
                          </p>
                          {form ? (
                            <a href={form} className="btn small" style={{ justifySelf: "start", marginTop: "0.75rem" }} {...external}>
                              {fill(t.meet.card.adopt, { name })}
                              <span className="sr-only"> ({c.externalNote})</span>
                            </a>
                          ) : null}
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
          <p className={s.note}>{t.meet.sixMonths}</p>
          <p className={s.note}>{t.meet.transfer}</p>
        </div>
      </section>

      {/* Paket dan harga */}
      <section className="section on-light" aria-labelledby="pkg-title">
        <div className="container">
          <SectionHead id="pkg-title" title={t.packages.title} lede={t.packages.lede} />
          <div className={s.tableWrap}>
            <table className={s.table}>
              <caption>{t.packages.caption}</caption>
              <thead>
                <tr>
                  <th scope="col">{t.packages.group}</th>
                  {adoptPackageOrder.map((p) => (
                    <th key={p} scope="col" className={p === "rimba" ? s.best : undefined}>
                      {t.packages.names[p]}
                      {p === "rimba" ? <span className={s.badge}>{t.packages.bestValue}</span> : null}
                    </th>
                  ))}
                  <th scope="col">
                    {t.packages.names.intl}
                    <span className={s.sub}>{t.packages.intlNote}</span>
                  </th>
                </tr>
              </thead>
              <tbody>
                {adoptGroupOrder.map((g: AdoptGroup) => (
                  <tr key={g}>
                    <th scope="row">{t.meet.groups[g]}</th>
                    {adoptPackageOrder.map((p) => {
                      const v = adoptPrices[g][p];
                      return (
                        <td key={p} className={p === "rimba" ? s.best : undefined}>
                          {v === undefined ? (
                            <span className={s.na}>
                              <span aria-hidden="true">–</span>
                              <span className="sr-only">{t.packages.notOffered}</span>
                            </span>
                          ) : (
                            <>
                              {idr(v, locale)}
                              {p === "rimba" ? <span className={s.sub}>{fill(t.packages.perMonth, { price: idr(perMonth(g), locale) })}</span> : null}
                            </>
                          )}
                        </td>
                      );
                    })}
                    <td>USD {adoptPrices[g].intlUsd}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Yang diterima */}
      <section className="section on-soft" aria-labelledby="receive-title">
        <div className="container">
          <SectionHead id="receive-title" title={t.receive.title} />
          <ul className={s.pkgs}>
            {packageIds.map((p) => (
              <li key={p} className={s.pkg} data-best={p === "rimba" ? "" : undefined}>
                <h3>{t.packages.names[p]}</h3>
                {p === "rimba" ? <span className={s.tag}>{t.packages.bestValue}</span> : null}
                <ul>
                  {t.receive.items[p].map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
          <p className={s.note}>{t.receive.all}</p>
        </div>
      </section>

      {/* Hadiah */}
      <section className="section on-dark" aria-labelledby="gift-title">
        <div className="container">
          <div style={{ display: "grid", gap: "1.25rem", justifyItems: "start", maxWidth: "46rem" }}>
            <h2 id="gift-title" className="title-md">
              {t.gift.title}
            </h2>
            <p className="lede">{t.gift.body}</p>
            {form ? (
              <a href={form} className="btn" {...external}>
                {t.gift.cta}
                <span className="sr-only"> ({c.externalNote})</span>
              </a>
            ) : null}
          </div>
        </div>
      </section>

      {/* Tombol penutup */}
      <section className="section on-light" aria-labelledby="end-title">
        <div className="container">
          <h2 id="end-title" className="title-md">
            {t.end.title}
          </h2>
          <div className={s.actions}>
            {form ? (
              <a href={form} className="btn" {...external}>
                {t.end.adopt}
                <span className="sr-only"> ({c.externalNote})</span>
              </a>
            ) : null}
            {terms ? (
              <a href={terms} className="btn btn--ghost" {...external}>
                {t.end.terms} ({t.end.termsNote})
                <span className="sr-only"> ({c.externalNote})</span>
              </a>
            ) : null}
          </div>
          <p style={{ marginTop: "1.5rem", fontWeight: 600 }}>{t.end.questions}</p>
          <MailButton locale={locale} mail="adopt" ghost>
            {c.footer.emailUs}
          </MailButton>
        </div>
      </section>

      <NewsletterBand locale={locale} />
    </>
  );
}
