import { ProjectLinks } from "@/components/Discovery";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticleData, ReadingList } from "@/components/Journal";
import { ProjectCTA } from "@/components/System";
import { articleMetadata, guides } from "@/lib/journal";
import { ChoosingFactory, OrderPlanning, FabricWeight } from "./guides";

const content: Record<string, React.ReactNode> = {
  "MC-INT-003": <ChoosingFactory />,
  "MC-INT-004": <OrderPlanning />,
  "MC-INT-005": <FabricWeight />,
};

export const dynamicParams = false;
export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

async function getGuide({ params }: Props) {
  const { slug } = await params;
  return guides.find(guide => guide.slug === slug) ?? notFound();
}

export async function generateMetadata(props: Props) {
  return articleMetadata(await getGuide(props));
}

export default async function GuidePage(props: Props) {
  const guide = await getGuide(props);
  const body = "sections" in guide ? <>
    <p>{guide.lead}</p>
    {guide.sections.map(([heading, first, second]) => <section key={heading}>
      <h2>{heading}</h2><p>{first}</p><p>{second}</p>
    </section>)}
    <blockquote>{guide.takeaway}</blockquote>
    <ProjectLinks product={guide.product} service={guide.service} />
  </> : content[guide.id];
  return <main id="main-content">
    <ArticleData article={guide} />
    <article className="journal-guide">
      <header>
        <Link href="/blog">← Journal</Link>
        <h1>{guide.title}</h1>
        <p>By Moist Corp · <time dateTime={guide.date}>{new Date(guide.date).toLocaleDateString("en-GB", { dateStyle: "long", timeZone: "UTC" })}</time></p>
      </header>
      <div className={"sections" in guide ? "guide-photo product-photo" : "guide-photo"}><Image src={guide.image.src} alt={guide.image.alt} fill preload sizes="(max-width: 1000px) 100vw, 960px" /></div>
      <div className="guide-body">{body}</div>
    </article>
    <ReadingList current={guide.id} />
    <ProjectCTA />
  </main>;
}
