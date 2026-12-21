import type { Metadata } from "next";
import { Gallery } from "@/components/Gallery";
import { HillsideSlider } from "@/components/HillsideSlider";
import { DroneCompare } from "@/components/DroneCompare";
import { SiteViews } from "@/components/SiteViews";
import { NewsletterBand } from "@/components/NewsletterBand";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { ProgramTabs } from "@/components/ProgramTabs";
import { SectionHead } from "@/components/SectionHead";
import { Split } from "@/components/Split";
import { StatRow } from "@/components/StatRow";
import { common } from "@/content/common";
import { droneCopy } from "@/content/drone";
import { droneVideos } from "@/data/drone";
import { siteViewsCopy } from "@/content/siteviews";
import { siteViews, siteViewSpot } from "@/data/siteviews";
import { hillsideCopy } from "@/content/hillside";
import { programsCopy } from "@/content/programs";
import { photos } from "@/data/photos";
import { restoration } from "@/data/programs";
import { site } from "@/data/site";
import { fill, fullDate, num } from "@/lib/format";
import { localePath } from "@/lib/i18n";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/programs/restoration">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/programs/restoration", programsCopy[locale].restoration.meta);
}

export default async function RestorationPage({ params }: PageProps<"/[locale]/programs/restoration">) {
  const locale = await resolveLocale(params);
  const t = programsCopy[locale].restoration;
  const c = common[locale];
  const h = hillsideCopy[locale];
  const sv = siteViewsCopy[locale];
  const dr = droneCopy[locale];

  return (
    <>
      <PageHero
        locale={locale}
        accent="restoration"
        image={photos.heroes.temboan}
        crumbs={[{ text: c.nav.programs, href: localePath(locale, "/programs") }, { text: t.meta.title }]}
        title={t.hero.title}
        lede={t.hero.lede}
      >
        <ProgramTabs locale={locale} current="restoration" />
      </PageHero>


      {/* Pengantar program */}
      <section className="section on-soft" aria-labelledby="intro-title">
        <div className="container">
          <div className="prose" style={{ maxWidth: "none" }}>
            <h2 id="intro-title" className="title-md" style={{ marginBottom: "1.5rem" }}>
              {t.intro.title}
            </h2>
            <div className="cols2">
              {t.intro.body.map((p) => (
                <p key={p} style={{ fontSize: "1.15rem" }}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Temboan Restoration Project */}
      <section className="section on-light" aria-labelledby="project-title">
        <div className="container">
          <Split
            ratio="6-5"
            align="center"
            left={
              <div className="prose">
                <h2 id="project-title" className="title-md" style={{ marginBottom: "1.5rem" }}>
                  {t.project.title}
                </h2>
                {t.project.body.map((p) => (
                  <p key={p} style={{ fontSize: "1.15rem" }}>
                    {fill(p, { ha: num(restoration.conservationHa.v, locale) })}
                  </p>
                ))}
              </div>
            }
            right={
              <Photo pic={photos.restoration.project} locale={locale} ratio="4 / 3" sizes="(max-width: 52rem) 100vw, 40vw" />
            }
          />
        </div>
      </section>

      {/* Restorasi dalam angka */}
      <section className="section on-dark" aria-labelledby="stats-title">
        <div className="container">
          <SectionHead
            id="stats-title"
            meta={[
              fill(c.labels.asOf, { date: fullDate(site.lastUpdated, locale) }),
              fill(t.stats.years, { n: restoration.restoredYears }),
            ]}
            title={t.stats.title}
          />
          <StatRow
            stats={[
              { label: t.stats.area, value: num(restoration.conservationHa.v, locale), unit: c.labels.ha, ph: restoration.conservationHa.ph },
              { label: t.stats.temboan, value: num(restoration.restoredTemboanHa.v, locale), unit: c.labels.ha, ph: restoration.restoredTemboanHa.ph },
              {
                label: t.stats.other,
                value: `${num(restoration.restoredKayuwatuMahembangHa.v, locale)}+`,
                unit: c.labels.ha,
                ph: restoration.restoredKayuwatuMahembangHa.ph,
              },
            ]}
          />
        </div>
      </section>

      {/* Lereng pulih */}
      <section className="section on-soft" aria-labelledby="hillside-title">
        <div className="container">
          <SectionHead id="hillside-title" meta={[h.meta, h.source]} title={h.title} lede={h.body} />
          <HillsideSlider locale={locale} />
        </div>
      </section>

      {/* Satelit dan 360° */}
      <section className="section on-light" aria-labelledby="views-title">
        <div className="container">
          <SectionHead id="views-title" meta={[sv.meta, sv.source]} title={sv.title} lede={sv.body} />
          <SiteViews
            locale={locale}
            copy={sv}
            views={siteViews}
            spot={{ lat: Number(siteViewSpot.lat.v), lon: Number(siteViewSpot.lon.v), zoom: Number(siteViewSpot.zoom.v), ph: Boolean(siteViewSpot.lat.ph || siteViewSpot.lon.ph) }}
          />
        </div>
      </section>

      {/* Pemantauan drone: dua penerbangan berdampingan */}
      <section className="section on-soft" aria-labelledby="drone-title">
        <div className="container">
          <SectionHead id="drone-title" meta={[dr.meta, dr.source]} title={dr.title} lede={dr.body} />
          <DroneCompare locale={locale} copy={dr} videos={droneVideos} />
        </div>
      </section>


      {/* Galeri */}
      <section className="section on-soft" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead id="gallery-title" title={t.gallery.title} />
          <Gallery items={photos.temboan} locale={locale} labelledBy="gallery-title" />
        </div>
      </section>

      <NewsletterBand locale={locale} />
    </>
  );
}
