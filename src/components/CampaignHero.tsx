import Image from "next/image";

type HeroImage = { src: string; alt: string; position?: string };

export default function CampaignHero({ image }: { image: HeroImage }) {
  return <section className="lookbook" aria-label="Moist Corp lookbook">
    <Image src={image.src} alt={image.alt} fill preload sizes="100vw" style={{ objectFit: "cover", objectPosition: image.position }} />
    <div className="lookbook-caption">
      <h1>Where Great Brands Are Made</h1>
      <p>Custom apparel and accessories, from the first sketch to the finished collection.</p>
    </div>
  </section>;
}
