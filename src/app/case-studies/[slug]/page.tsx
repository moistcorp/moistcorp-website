import { ProjectLinks, SearchData } from "@/components/Discovery";
import type { Metadata } from "next";
import { PageTrail } from "@/components/Astryx";
import { notFound } from "next/navigation";
import { CaseStudyGallery, CaseStudyMedia } from "@/components/CaseStudy";
import { ArrowLink, ProjectCTA } from "@/components/System";
import { caseStudies, getCaseStudy } from "@/lib/case-studies";

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return caseStudies.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) return {};

  return {
    title: study.seo.title,
    description: study.seo.description,
    alternates: { canonical: `/case-studies/${study.slug}` },
    twitter: { title: study.seo.title, description: study.seo.description, card: "summary_large_image", images: [study.images[0].src] },
    openGraph: {
      images: [study.images[0].src],
      title: study.seo.title,
      description: study.seo.description,
      url: `/case-studies/${study.slug}`,
      type: "article",
    },
  };
}

export default async function CaseStudyPage({ params }: Props) {
  const { slug } = await params;
  const study = getCaseStudy(slug);
  if (!study) notFound();

  return <main id="main-content" className="case-study-page">
    <SearchData type="Article" name={study.seo.title} description={study.seo.description} image={study.images[0].src} path={`/case-studies/${slug}`} parent="Work" href="/case-studies" />
    <article>
      <header className="case-study-hero grid-dark"><div className="container">
        <div className="case-study-breadcrumb"><PageTrail parent="Work" href="/case-studies" current={study.client} dark /></div>
        <div className="case-study-hero-grid">
          <div><h1>{study.client}</h1><h2>{study.title}</h2></div>
          <div className="case-study-intro"><p>{study.intro}</p><div className="button-row"><ArrowLink href="/contact">Start a project</ArrowLink><ArrowLink href="/capabilities" secondary>View capabilities</ArrowLink></div></div>
        </div>
        <dl className="case-study-metadata">{study.metadata.map(([label, value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>
      </div></header>

      <section className="case-study-hero-image"><div className="container"><CaseStudyMedia image={study.images[0]} projectId={study.projectId} hero /></div></section>

      <section className="case-study-story section"><div className="container">
        {study.sections.map((section) => <section className="case-study-story-row" key={section.index}>
          <div><span>{section.index}</span><h2>{section.title}</h2></div><p>{section.copy}</p>
        </section>)}
      </div></section>

      <CaseStudyGallery images={study.images.slice(1)} projectId={study.projectId} />
    </article>
    <section className="container service-copy">
      {slug === "alienkind" ? <>
        <div><h2>How to brief a similar print</h2><p>Send the finished print width, the distance below the back collar and a reference for the washed fabric. Ask to see a trial on the same knit and colour as the production tee.</p></div>
        <ProjectLinks service="brand-merchandise" guide="t-shirt-gsm-fabric-weight-guide" />
      </> : slug === "octoloom" ? <>
        <div><h2>Planning a custom pattern?</h2><p>Send front and back sketches. Mark where strips cross and include a close-up reference for the raised edges and final colour.</p></div>
        <ProjectLinks service="streetwear" guide="clothing-tech-pack-template" />
      </> : slug === "farborn" ? <>
        <div><h2>Developing a training top?</h2><p>Share the shoulder width, armhole depth and artwork dimensions. Include a reference garment if you already have a preferred fit.</p></div>
        <ProjectLinks service="activewear" guide="garment-sample-fit-review" />
      </> : <>
        <div><h2>Planning a similar order?</h2><p>For a 100-pair run, send a size split that totals 100. Include the inseam, rise and waistband measurements for the base size and review artwork placement on the smallest leg panel.</p></div>
        <ProjectLinks service="low-moq-clothing" guide="clothing-moq-100-piece-production-run" />
      </>}
    </section>
    <ProjectCTA />
  </main>;
}
