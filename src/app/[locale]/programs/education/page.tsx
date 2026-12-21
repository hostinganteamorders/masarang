import type { Metadata } from "next";
import { ActivityList, type Activity } from "@/components/ActivityList";
import { ExtLink } from "@/components/ExtLink";
import { MailButton } from "@/components/MailButton";
import { Ph } from "@/components/Ph";
import { Gallery } from "@/components/Gallery";
import { NewsletterBand } from "@/components/NewsletterBand";
import { PageHero } from "@/components/PageHero";
import { Photo } from "@/components/Photo";
import { ProgramTabs } from "@/components/ProgramTabs";
import { SectionHead } from "@/components/SectionHead";
import { StatRow } from "@/components/StatRow";
import { common } from "@/content/common";
import { programsCopy } from "@/content/programs";
import { edutourCatalog } from "@/data/media";
import { photos } from "@/data/photos";
import { localePath } from "@/lib/i18n";
import { resolveLocale } from "@/lib/locale";
import { pageMetadata } from "@/lib/seo";

function Steps({ items }: { items: string[] }) {
  return (
    <ol style={{ margin: "0.5rem 0 1rem", paddingLeft: "1.4rem", display: "grid", gap: "0.35rem" }}>
      {items.map((step) => (
        <li key={step}>{step}</li>
      ))}
    </ol>
  );
}

export async function generateMetadata({
  params,
}: PageProps<"/[locale]/programs/education">): Promise<Metadata> {
  const locale = await resolveLocale(params);
  return pageMetadata(locale, "/programs/education", programsCopy[locale].education.meta);
}

export default async function EducationPage({ params }: PageProps<"/[locale]/programs/education">) {
  const locale = await resolveLocale(params);
  const t = programsCopy[locale].education;
  const c = common[locale];
  const it = t.items;

  const subStyle = { display: "grid", gap: "1.25rem", marginTop: "0.5rem" } as const;

  const hasPh = (text: string) => text.includes("[");

  const activities: Activity[] = [
    {
      id: "tumbuh",
      title: it.tumbuh.title,
      body: it.tumbuh.body,
      photo: photos.educationItems.tumbuh,
      children: (
        <div style={subStyle}>
          <p className="num" style={{ fontSize: "1.2rem" }}>
            {it.tumbuh.tagline}
          </p>
          <p>
            <MailButton locale={locale} mail="visit">
              {it.tumbuh.visit}
            </MailButton>
          </p>
        </div>
      ),
    },
    { id: "lokawaya", title: it.lokawaya.title, body: it.lokawaya.body, photo: photos.educationItems.lokawaya },
    {
      id: "sapa",
      title: it.sapa.title,
      body: it.sapa.body,
      photo: photos.educationItems.sapa,
      children: (
        <p className="num" style={{ fontSize: "1.2rem" }}>
          {it.sapa.tagline}
        </p>
      ),
    },
    {
      id: "residency",
      title: it.residency.title,
      body: it.residency.body,
      children: (
        <div style={subStyle}>
          <div>
            <h4 className="num" style={{ fontSize: "1.5rem" }}>
              {it.residency.edutour.title}
            </h4>
            <p style={{ color: "var(--muted)" }}>{hasPh(it.residency.edutour.body) ? <Ph on>{it.residency.edutour.body}</Ph> : it.residency.edutour.body}</p>
            <div style={{ marginTop: "1rem", maxWidth: "34rem" }}>
              <Photo pic={photos.educationItems.residency} locale={locale} ratio="16 / 10" sizes="(max-width: 52rem) 100vw, 34rem" />
            </div>
            <p style={{ marginTop: "0.75rem" }}>
              <ExtLink link={edutourCatalog} locale={locale} className="btn btn--ghost" />
            </p>
          </div>
          <div>
            <h4 className="num" style={{ fontSize: "1.5rem" }}>
              {it.residency.storylab.title}
            </h4>
            <p style={{ color: "var(--muted)" }}>{hasPh(it.residency.storylab.body) ? <Ph on>{it.residency.storylab.body}</Ph> : it.residency.storylab.body}</p>
            <div style={{ marginTop: "1rem", maxWidth: "34rem" }}>
              <Photo pic={photos.educationItems.storylab} locale={locale} ratio="16 / 10" sizes="(max-width: 52rem) 100vw, 34rem" />
            </div>
          </div>
        </div>
      ),
    },
    {
      id: "outreach",
      title: it.outreach.title,
      body: it.outreach.body,
      photo: photos.educationItems.outreach,
      ph: hasPh(it.outreach.body),
      children: (
        <StatRow
          size="md"
          stats={[{ label: it.outreach.students, value: "4,200+" }]}
        />
      ),
    },
    {
      id: "volunteering",
      title: it.volunteering.title,
      body: it.volunteering.body,
      photo: photos.educationItems.volunteering,
      ph: hasPh(it.volunteering.body),
      children: (
        <div style={subStyle}>
          <StatRow size="md" stats={[{ label: it.volunteering.volunteers, value: "100+" }]} />
          <h4 className="num" style={{ fontSize: "1.5rem" }}>
            {it.volunteering.applyTitle}
          </h4>
          <Steps items={it.volunteering.steps} />
          <p>
            <MailButton locale={locale} mail="volunteer">
              {it.volunteering.cta}
            </MailButton>
          </p>
        </div>
      ),
    },
  ];

  return (
    <>
      <PageHero
        locale={locale}
        accent="education"
        image={photos.heroes.education}
        crumbs={[{ text: c.nav.programs, href: localePath(locale, "/programs") }, { text: t.meta.title }]}
        title={t.hero.title}
        lede={t.hero.lede}
      >
        <ProgramTabs locale={locale} current="education" />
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

      <section className="section on-light" aria-labelledby="list-title">
        <div className="container">
          <SectionHead id="list-title" title={t.listTitle} />
          <ActivityList items={activities} locale={locale} />
        </div>
      </section>

      <section className="section on-soft" aria-labelledby="gallery-title">
        <div className="container">
          <SectionHead id="gallery-title" title={t.gallery.title} />
          <Gallery items={photos.education} locale={locale} labelledBy="gallery-title" />
        </div>
      </section>

      <NewsletterBand locale={locale} />
    </>
  );
}
