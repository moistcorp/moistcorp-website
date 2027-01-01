export type CaseStudyImage = {
  key: string;
  label: string;
  src: string;
  alt: string;
  position?: string;
  fit?: "cover" | "contain";
};

export type CaseStudy = {
  slug: "alienkind" | "grantiro" | "octoloom" | "farborn";
  projectId: "MC-CS-001" | "MC-CS-002" | "MC-CS-003" | "MC-CS-004";
  client: string;
  cardTitle: string;
  title: string;
  intro: string;
  metadata: ReadonlyArray<readonly [string, string]>;
  sections: ReadonlyArray<{
    index: string;
    title: string;
    copy: string;
  }>;
  images: ReadonlyArray<CaseStudyImage>;
  seo: {
    title: string;
    description: string;
  };
};

export const caseStudies: ReadonlyArray<CaseStudy> = [
  {
    slug: "alienkind",
    projectId: "MC-CS-001",
    client: "Alienkind",
    cardTitle: "2,000+ screen-printed T-shirts",
    title: "Screen printing on 260 GSM French terry",
    intro: "For its first streetwear collection, Bengaluru-based Alienkind chose six designs in four colours. We shipped more than 2,000 T-shirts within 14 days of pre-production sample approval.",
    metadata: [
      ["PROJECT", "MC-CS-001"],
      ["CLIENT", "ALIENKIND"],
      ["TYPE", "MERCHANDISE DEVELOPMENT"],
      ["FABRIC", "260 GSM COTTON FRENCH TERRY"],
      ["PRINT", "SCREEN PRINT"],
      ["STATUS", "COMPLETED"],
    ],
    sections: [
      {
        index: "01",
        title: "Three months of sampling",
        copy: "We worked through roughly seven to ten samples over nearly three months. Alienkind and our team revised the graphics, stitching, fit and sizing before settling on 260 GSM French terry made from 100% cotton.",
      },
      {
        index: "02",
        title: "Changing mills",
        copy: "The mill shut down after Alienkind approved the lab dips and we placed the order. We lost about a week. We already had two alternatives, so we moved the order to a second mill and secured a priority dyeing slot.",
      },
      {
        index: "03",
        title: "Getting Jet Black right",
        copy: "The first black came out too light. We paid to have it dyed again. All four colours arrived within 20 days, including Jet Black, Stalactite, Red and Blue. We usually allow about five weeks for fabric.",
      },
      {
        index: "04",
        title: "The shoot moved by a day",
        copy: "We made the pre-production samples in 72 hours and sent them to Bengaluru. A courier delay put them in the team’s hands on the scheduled shoot day. The models wore those samples the next day.",
      },
      {
        index: "05",
        title: "Production and packing",
        copy: "After approval we started production while the team finalised the neck labels. We sourced them in 48 hours. We screen printed the graphics and finished the garments with a softener and silicone wash.",
      },
      {
        index: "06",
        title: "From approval to dispatch",
        copy: "The first pieces shipped within seven days of approval and the last by day 14. We replaced pieces that failed quality checks and helped with SKU barcode labelling. Alienkind accepted the full shipment. For a comparable production run we typically plan for about 25 days, depending on capacity.",
      },
    ],
    images: [
      {
        key: "hero",
        label: "Finished garment / cobalt",
        src: "/images/case-studies/alienkind/BLUE-BACK_9f6865d8-b6dd-4235-ac18-cfa707066f7d.jpg.webp",
        alt: "Model wearing the cobalt Alienkind screen-printed French terry T-shirt produced by Moist Corp.",
        position: "center 58%",
        fit: "contain",
      },
      {
        key: "black-blue-full",
        label: "Screen print / black and blue",
        src: "/images/case-studies/alienkind/Back_Full_7ce67aac-ca0e-48ae-9140-17300a265ddb.jpg.webp",
        alt: "Full view of the black Alienkind T-shirt with blue, white, and grey screen-printed artwork.",
      },
      {
        key: "black-green-full",
        label: "Screen print / black and green",
        src: "/images/case-studies/alienkind/Back_Full_2e628022-18f4-4b72-9889-f0f70c5c86bb.jpg.webp",
        alt: "Full view of the black Alienkind T-shirt with green, white, and grey screen-printed artwork.",
      },
      {
        key: "blue-print-detail",
        label: "Print detail / cobalt",
        src: "/images/case-studies/alienkind/Back_Closeup_07c51d94-a067-46b3-9c90-714a9d4d916b.jpg.webp",
        alt: "Close-up of the detailed white, grey, and blue screen print on cobalt French terry fabric.",
      },
      {
        key: "black-print-detail",
        label: "Print detail / black",
        src: "/images/case-studies/alienkind/Back_Closeup_c84ab976-6d4b-46ee-ae2a-06399128cefd.jpg.webp",
        alt: "Close-up of the layered blue, white, grey, and black screen print on Alienkind merchandise.",
      },
      {
        key: "ak-red",
        label: "Neck label and print",
        src: "/studio/photos/ak-red.webp",
        alt: "Finished red Alienkind T-shirt with a woven neck label and white chest print",
        fit: "contain",
      },
      {
        key: "ak-white",
        label: "Colour variation",
        src: "/studio/photos/ak-white.webp",
        alt: "Green and blue artwork screen printed on white French terry",
        fit: "contain",
      },
      {
        key: "ak-store",
        label: "Inside the Alienkind store",
        src: "/studio/photos/ak-store.webp",
        alt: "Red ceiling and illuminated spacecraft artwork inside the Alienkind store",
        fit: "contain",
      },
      {
        key: "ak-display",
        label: "Our T-shirts on the rack at Alienkind",
        src: "/studio/photos/ak-display.webp",
        alt: "Black and cobalt blue graphic T-shirts made by Moist Corp on display at Alienkind",
        fit: "contain",
      },
    ],
    seo: {
      title: "Alienkind | 2,000+ Screen-Printed T-Shirts by Moist Corp",
      description: "How Moist Corp changed mills, re-dyed Jet Black and shipped 2,000+ cotton French terry T-shirts within 14 days of sample approval for Alienkind.",
    },
  },
  {
    slug: "grantiro",
    projectId: "MC-CS-002",
    client: "Grantiro",
    cardTitle: "100 pairs of daisy sweatpants",
    title: "A 100-piece production run",
    intro: "Grantiro ordered 100 pairs of black sweatpants with white daisies running down the legs. That single style met our minimum order for custom production.",
    metadata: [
      ["PROJECT", "MC-CS-002"],
      ["CLIENT", "GRANTIRO"],
      ["TYPE", "APPAREL MANUFACTURING"],
      ["PRODUCTION", "100 PCS"],
      ["STATUS", "COMPLETED"],
    ],
    sections: [
      {
        index: "01",
        title: "One style, 100 pairs",
        copy: "The minimum applies to a style. For Grantiro, the whole run shared the same sweatpant pattern and artwork. For a similar order, tell us how many pairs you need in each size.",
      },
      {
        index: "02",
        title: "Room for the artwork",
        copy: "The daisies sit below the side pocket. The flowers are wide, but the stems that connect them are fine. On a smaller leg panel the distance between the design and the seam matters as much as the flower size.",
      },
      {
        index: "03",
        title: "Waistband construction",
        copy: "The gathered waistband has parallel rows of stitching. A matching black drawcord runs through two metal eyelets, with metal tips on the ends.",
      },
      {
        index: "04",
        title: "Checking the length",
        copy: "The production photo shows the measuring tape laid along the leg. Starting at the top of the waistband includes the waistband depth in the finished length. We completed the order and delivered all 100 pairs.",
      },
    ],
    images: [
      {
        key: "hero",
        label: "Finished pants",
        src: "/images/case-studies/grantiro/Change_sunflowers_with_daisies_2K_202607082155.jpg.webp",
        alt: "Front view of Grantiro black pants with embroidered daisies, manufactured by Moist Corp.",
        position: "center 58%",
      },
      {
        key: "garment-detail",
        label: "Garment detail",
        src: "/images/case-studies/grantiro/Change_sunflowers_to_daisies_2K_202607091541.jpg.webp",
        alt: "Side view showing the embroidered daisy artwork on Grantiro pants manufactured by Moist Corp.",
      },
      {
        key: "gt-tape",
        label: "Length check",
        src: "/studio/photos/gt-tape.webp",
        alt: "Measuring the finished length of Grantiro sweatpants alongside the daisies",
        fit: "contain",
      },
      {
        key: "gt-cord",
        label: "Waistband detail",
        src: "/studio/photos/gt-cord.webp",
        alt: "Matching drawcord with metal tips on black sweatpants",
        fit: "cover",
      },
      {
        key: "gt-waist",
        label: "Stitching",
        src: "/studio/photos/gt-waist.webp",
        alt: "Rows of stitching securing the gathered elastic waistband",
        fit: "contain",
      },
    ],
    seo: {
      title: "Grantiro | 100 Pairs of Custom Sweatpants by Moist Corp",
      description: "See a 100-pair sweatpant order made in India for Grantiro, with daisy artwork, a gathered waistband and a finished length check.",
    },
  },
  {
    slug: "octoloom",
    projectId: "MC-CS-003",
    client: "Octoloom",
    cardTitle: "Contour Flow Pants",
    title: "Garment-dyed cotton twill trousers",
    intro: "Each raised curve on Octoloom’s Contour Flow Pants is a separate piece of fabric. A finished pair weighs approximately 1.2 kg.",
    metadata: [
      ["PROJECT", "MC-CS-003"],
      ["CLIENT", "OCTOLOOM"],
      ["TYPE", "HEAVYWEIGHT COTTON TWILL"],
      ["STATUS", "COMPLETED"],
    ],
    sections: [
      {
        index: "01",
        title: "Drawing the pattern",
        copy: "The hardest part was drafting the curves. Start just below the pocket and follow one line down the front. It runs alongside its neighbours, crosses another set of lines near the knee and loops back above the hem.",
      },
      {
        index: "02",
        title: "Cutting each strip",
        copy: "We cut each line separately from heavyweight cotton twill. Each strip needed its own shape so that it could follow its path when stitched onto the trousers. The close-up shows the raised edges where the strips sit on top of the base fabric.",
      },
      {
        index: "03",
        title: "Dyeing after assembly",
        copy: "Once every strip was stitched in place, we sent the trousers for garment dyeing. You can see the pattern continue on the back, from the patch pockets down to the hems.",
      },
    ],
    images: [
      {
        key: "oc-detail",
        label: "Applied twill strips",
        src: "/studio/photos/oc-detail.webp",
        alt: "Raised cotton twill strips curving below the front pocket",
        fit: "cover",
      },
      {
        key: "oc-front",
        label: "Front view",
        src: "/studio/photos/oc-front.webp",
        alt: "Contour Flow Pants showing intersecting bands of twill on both legs",
        fit: "contain",
      },
      {
        key: "oc-back",
        label: "Back view",
        src: "/studio/photos/oc-back.webp",
        alt: "Curves extending below the patch pockets to the hems",
        fit: "contain",
      },
    ],
    seo: {
      title: "Octoloom Contour Flow Pants | Cotton Twill by Moist Corp",
      description: "How Moist Corp patterned each curve, stitched separate strips of heavyweight cotton twill onto the trousers and garment dyed the finished pair.",
    },
  },
  {
    slug: "farborn",
    projectId: "MC-CS-004",
    client: "Farborn",
    cardTitle: "Sleeveless training tops",
    title: "Print placement on sleeveless training tops",
    intro: "We made sleeveless tops for Farborn with small chest lettering and larger graphics across the back. The front and back panels show how the same brand reads at two different scales.",
    metadata: [
      ["PROJECT", "MC-CS-004"],
      ["CLIENT", "FARBORN"],
      ["TYPE", "TRAINING TOPS"],
      ["STATUS", "COMPLETED"],
    ],
    sections: [
      {
        index: "01",
        title: "The chest print",
        copy: "The small white lettering sits high on the chest. The finished neckline gives a reference for where the top line sits and how much empty space surrounds it.",
      },
      {
        index: "02",
        title: "The back panel",
        copy: "One back design pairs the Farborn wordmark with several lines of smaller type. Another puts a figure between two parts of the brand name. The widest parts of the design sit close to the arm openings.",
      },
      {
        index: "03",
        title: "From panel to garment",
        copy: "Compare the cut front panel with the finished ribbed neckline. For a similar sleeveless top, mark the print width and the distance from the finished collar on your artwork. Check the clearance at both armholes on the smallest size.",
      },
    ],
    images: [
      {
        key: "fb-back",
        label: "Back graphic",
        src: "/studio/photos/fb-back.webp",
        alt: "White and grey Farborn training graphic across the back of a black sleeveless top",
        fit: "contain",
      },
      {
        key: "fb-chest",
        label: "Finished neckline",
        src: "/studio/photos/fb-chest.webp",
        alt: "Small white Farborn chest print below a ribbed collar",
        fit: "contain",
      },
      {
        key: "fb-front",
        label: "Cut front panel",
        src: "/studio/photos/fb-front.webp",
        alt: "Farborn print placement on a charcoal front panel",
        fit: "contain",
      },
      {
        key: "fb-print",
        label: "Back lettering",
        src: "/studio/photos/fb-print.webp",
        alt: "White Farborn lettering printed on a dark back panel",
        fit: "contain",
      },
    ],
    seo: {
      title: "Farborn | Custom Sleeveless Training Tops by Moist Corp",
      description: "See the chest lettering, back graphics and ribbed neck finish on sleeveless training tops made by Moist Corp in India for Farborn.",
    },
  },
] as const;

export function getCaseStudy(slug: string) {
  return caseStudies.find((study) => study.slug === slug);
}
