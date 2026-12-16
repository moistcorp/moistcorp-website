import { getProduct } from "./products";

type FieldGuide = {
  id: string; slug: string; title: string; category: string; description: string;
  product: string; service: string; lead: string;
  sections: [string, string, string][];
  takeaway: string;
};

const entries: FieldGuide[] = [
  {
    id: "MC-INT-006", slug: "start-clothing-brand-india-budget",
    title: "How much does it cost to start a clothing brand in India?",
    category: "Order planning", product: "t-shirts", service: "clothing-manufacturer-startups",
    description: "Build a first-drop budget in rupees, separate one-time costs from stock and calculate how many sales you need to recover your outlay.",
    lead: "Start with the money you can commit before the first sale. A garment quote covers only part of it. Your first sample, product photos and packaging can all fall due before a customer pays you.",
    sections: [
      ["Build a budget for one style", "Imagine a founder reserving ₹8,000 for development, ₹45,000 for 100 finished tees, ₹3,000 for inbound delivery and ₹9,000 for photography and launch materials. That adds up to ₹65,000. These invented figures show the method and are not a Moist Corp quote.",
      "Add a column for payment dates. If the photographer needs the production sample, moving the shoot earlier could mean paying for a separate sample and courier. Ask for the delivery date of that piece before booking a shoot."],
      ["Count the pieces you can sell", "Set aside four tees for photographs and gifting. That leaves 96 to sell. Recovering ₹65,000 across 96 sales requires about ₹677 per sold unit before selling expenses.",
      "If you collect ₹1,000 per sale after discounts and spend ₹150 per order on packing, payment fees and delivery, each single-item sale returns ₹850 toward that outlay. You need 77 completed sales to recover it. Returns, taxes and overheads can change the result."],
      ["Try a slower launch on paper", "At 50 completed sales, the same example returns ₹42,500. You still have 46 saleable tees, but ₹22,500 of the original outlay remains unrecovered. Could you pay the next supplier deposit at that point?",
      "Compare that answer with the cost of adding a second style. Moist Corp starts at 100 pieces per style, so a second cut means a separate production commitment. You can still photograph several looks using a single garment."]
    ],
    takeaway: "Before ordering, write down three numbers together — cash due before launch, saleable units and sales needed to recover the outlay.",
  },
  {
    id: "MC-INT-007", slug: "cost-to-manufacture-100-t-shirts",
    title: "How much does it cost to manufacture 100 T-shirts?",
    category: "Order planning", product: "t-shirts", service: "low-moq-clothing",
    description: "Compare two illustrative 100-tee quotes, including printing, sample charges, neck labels, packing and delivery.",
    lead: "For 100 T-shirts, every ₹10 change in the unit price changes the order by ₹1,000. A one-time print setup charge of ₹1,000 has exactly the same effect. Put both on the same sheet before choosing a supplier.",
    sections: [
      ["Write down what one tee includes", "Use one reference garment. For example, specify an oversized cotton tee, one body colour, a rib neck, one back print, a woven label and individual packing. Include the print size and artwork colours.",
      "Ask for a line against each item. A blank line could mean included, excluded or awaiting artwork. Get a written answer, particularly for labels, print trials and packing."],
      ["Compare two fictional quotes", "Supplier A lists ₹380 per tee plus ₹5,000 for printing, ₹2,000 for development and ₹1,500 for delivery. The total is ₹46,500, or ₹465 per piece. Supplier B lists ₹445 per printed tee plus ₹1,500 for delivery, with development included. That totals ₹46,000.",
      "In this illustration B costs ₹500 less, even though the first number is higher. Neither figure is a market rate or a Moist Corp offer. Check that both suppliers use the same tax basis and delivery destination."],
      ["Ask for one controlled change", "To reduce cost, request a second version that changes just one detail. Try one print location instead of two while keeping the approved cotton and fit. You can then see how much that design choice costs.",
      "Ask which development charges repeat on the next order. If the artwork or pattern changes, find out whether a new setup is needed. Keep the first-run and reorder figures separate."]
    ],
    takeaway: "For a quote from our team, send the fit, fabric preference, print dimensions, quantity by size and delivery postcode.",
  },
  {
    id: "MC-INT-008", slug: "240-vs-260-gsm-oversized-t-shirts",
    title: "240 vs 260 GSM for an oversized T-shirt",
    category: "Fabric", product: "t-shirts", service: "streetwear",
    description: "Use a controlled fit and wash comparison to decide whether an extra 20 grams per square metre changes the tee enough to matter.",
    lead: "Moving from 240 to 260 GSM adds about 8.3% to the mass of the same area of fabric. That figure alone cannot predict which oversized tee will sit better at the shoulder.",
    sections: [
      ["Keep the pattern fixed", "Cut both samples in the same base size. Use the same neck rib, sleeve length and hem depth. Ask for the same fibre, knit and finish where possible. Record any difference the supplier cannot match.",
      "If the 240 GSM swatch is jersey and the 260 GSM swatch is French terry, record the comparison as two different fabrics. You cannot attribute the result to the 20 GSM difference alone."],
      ["Photograph the side seam", "Put both tees on the same person and photograph the side view at the same distance. Watch the gap between the sleeve and upper arm. Does the hem hang close, or does the body stand away at the waist?",
      "Repeat the comparison seated. Fabric that holds a boxy silhouette in a standing photograph may bunch at the front. Decide which behaviour suits the way the tee will be worn."],
      ["Check the printed version", "Place the same artwork on both samples. Check the back panel against the body, especially at the bottom edge of a large solid print. Wash according to your proposed care instructions and compare the measurements again.",
      "Moist Corp used 260 GSM cotton French terry for Alienkind’s screen-printed merchandise. That project paired weight with a specific wash. For another brand, a softer 240 GSM option might meet the brief more closely."]
    ],
    takeaway: "Approve one labelled sample with the exact weight, knit, finish and pattern revision. Keep the second sample as a reference for what you decided against.",
  },
  {
    id: "MC-INT-009", slug: "clothing-tech-pack-template",
    title: "How to create a clothing tech pack for your first sample",
    category: "Sampling", product: "hoodies", service: "sampling-development",
    description: "A practical tech pack template with measurement points, artwork instructions and an example revision for a pullover hoodie.",
    lead: "A tech pack is the set of instructions a sample maker can use without you standing beside the cutting table. Start with a front view, a back view and a measurement sheet. Give all three the same style number and revision date.",
    sections: [
      ["Page one — identify the style", "Copy this example and replace the values. Style H01, revision 2, pullover hoodie, base size M, relaxed fit, cotton French terry, black body, matching rib, double-layer hood, no drawcord. Attach front and back sketches with seam and pocket positions marked.",
      "List every component separately. Include hood lining, cuff rib, thread, labels and packing. Mark undecided items as open questions and name the person who will approve each one."],
      ["Page two — show how to measure", "For a flat chest width, draw a line across the garment and specify its distance below the armhole. For body length, mark the shoulder starting point and whether the measurement includes the bottom rib.",
      "Use a row for each point with columns for target, permitted variation and actual sample. A fictional chest target of 60 cm with an agreed variation of 1 cm allows 59 to 61 cm. Other measurements may need different limits."],
      ["Page three — locate the artwork", "Give the actual print width and height. Tie its centre to the garment centre line and its top edge to a named seam. Include the artwork file name and colour reference. A screenshot alone leaves the print scale open.",
      "After the fitting, issue a dated change list. For example, shorten the sleeve by 2 cm, retain cuff depth and keep the chest unchanged. Replace the old spec sheet so a sample maker cannot accidentally use both."]
    ],
    takeaway: "Send one folder containing the current drawing, measurements, component list, artwork and change log. Ask the factory to confirm the revision number.",
  },
  {
    id: "MC-INT-010", slug: "private-label-vs-custom-clothing",
    title: "Private label vs custom clothing manufacturing",
    category: "Sourcing", product: "sweatshirts", service: "private-label-clothing",
    description: "Decide whether to adapt an existing clothing style or develop a new pattern by comparing fit, branding and sample approvals.",
    lead: "Private label describes whose brand appears on the garment. Custom development describes how much of the garment you change. A single project can involve both, so tell the factory which decisions you want to own.",
    sections: [
      ["When an existing shape works", "Suppose a crewneck fits exactly as you want. You need a new chest print, a neck label and a branded swing tag. Ask for the existing measurement chart and confirm which fabric and colours are available for that shape.",
      "Approve a decorated sample. Check whether the neck label sits flat, whether the print clears the armhole in the smallest size and whether the final wash changes the base garment."],
      ["When to develop a new pattern", "If you want a wider sleeve, a shorter body and a different shoulder angle, mark those changes on a reference piece. They interact. Moving the shoulder seam can change where the cuff lands even when sleeve length stays the same.",
      "Ask what the development quote includes. Confirm the base size, revision allowance, grading across sizes and who retains the final pattern. Record the terms before placing the order."],
      ["Test both routes with one brief", "Send the same design to the sample team and request two options. First, identify the closest available shape and its limitations. Second, describe the work needed for a new block.",
      "Compare the sample cost and timeline alongside the fit differences. If the dropped shoulder is the defining feature in your campaign, saving one fitting may have little value if the sleeve lands in the wrong place."]
    ],
    takeaway: "Write a short list of details that must be unique to your brand. Give the supplier flexibility on the rest when requesting options.",
  },
  {
    id: "MC-INT-011", slug: "first-streetwear-collection",
    title: "How to plan your first streetwear collection",
    category: "Order planning", product: "waffle-full-sleeves", service: "streetwear",
    description: "Build a release around one silhouette, check print placement across sizes and plan production quantities for a first streetwear drop.",
    lead: "Choose the garment that has to work even without the graphic. For an oversized tee, that could be a sleeve that ends just above the elbow and a body that sits at the waistband. Write those two decisions down before choosing the print.",
    sections: [
      ["Plan the drop in units", "At 100 units per style, a tee, hoodie and pair of cargos require at least 300 garments at Moist Corp. Draw the release as a list of styles and quantities. Add the colour and size breakdown beneath each style.",
      "If your budget covers one style, develop a single strong sample and photograph it in several outfits. Ask how separate graphics or washes affect minimums before counting them as one production run."],
      ["Check graphics on real panels", "Print a paper version at the intended width. Place it on the smallest sample and measure the space to each armhole. Repeat on the largest body. Decide whether one artwork size gives both garments the effect you want.",
      "For sleeve graphics, photograph the garment with arms relaxed. A motif that reads clearly on a flat pattern may turn toward the body once the sleeve is sewn."],
      ["Choose the release date from the delivery date", "Work backwards from the day customers expect dispatch. Allow time to receive cartons, count units, inspect samples from each size, photograph the finished colour and pack early orders.",
      "Ask the factory which date depends on final artwork and which depends on fabric approval. If one graphic is still changing, find out whether the remaining garments can progress independently."]
    ],
    takeaway: "Keep one release sheet with a row per style and columns for sample approval, artwork approval, production, arrival and stock available for sale.",
  },
  {
    id: "MC-INT-012", slug: "screen-printing-vs-embroidery",
    title: "Screen printing vs embroidery for branded clothing",
    category: "Decoration", product: "tote-bags", service: "brand-merchandise",
    description: "Choose between ink and stitched artwork with a sample test for small logos, large graphics, canvas totes and textured garments.",
    lead: "A small chest mark and a full back illustration ask different things of a garment. For the chest mark, try stitched detail if you want a raised finish. For a broad illustration, start with a screen print trial and assess how the panel moves.",
    sections: [
      ["Compare the smallest detail", "Set the logo to its final width. Look for narrow gaps inside letters, fine outlines and tiny registered marks. Ask for a stitch sample or a print trial at that width on the intended fabric.",
      "Place the result beside the original at normal viewing distance. If a gap closes, simplify that part of the artwork or increase the size. Enlarging the proof on a phone can hide the problem."],
      ["Check the reverse side", "Turn an embroidered sample inside out. Feel the backing against the skin and check whether the surface puckers around the design. On a tote, inspect the inside for loose ends that could catch on its contents.",
      "On a printed sample, bend the panel where the artwork ends. Compare how the print feels across the chest with how it feels on the sleeve. Request a wash trial using the intended care instructions."],
      ["Ask for comparable costs", "For screen printing, supply the number of colours, locations and finished dimensions. For embroidery, ask about digitising, stitch count and backing. Separate one-time setup from the cost per garment.",
      "Specify whether the design sits on an open panel or a finished item. A pocket or seam can limit access. Confirm which decoration methods are available for that garment before pricing the full collection."]
    ],
    takeaway: "Approve the physical decoration sample with its position marked. Keep the file name and dimensions with the order.",
  },
  {
    id: "MC-INT-013", slug: "french-terry-vs-fleece-hoodies",
    title: "French terry vs brushed fleece for hoodies",
    category: "Fabric", product: "hoodies", service: "sampling-development",
    description: "Compare the inside face, hood construction, cuff recovery and wash behaviour of two hoodie fabrics before approving production.",
    lead: "Turn the hoodie inside out. French terry has visible loops on the reverse. Brushed fleece has a raised, fuzzy face. Choose the feel you want against the skin, then check how the complete hoodie behaves with a hood, pocket and rib attached.",
    sections: [
      ["Test the hood first", "A double-layer hood places two layers of fabric behind the neck. Put it up, turn your head and then let it fall. Check whether it pulls the front neckline back or makes the sweatshirt sit unevenly.",
      "If the hood is too heavy, ask to sample a different lining while keeping the body the same. Check whether the lining changes the shade at the edge of the hood."],
      ["Look at the seams and cuffs", "Compare the thickness where the pocket corner meets the body. Run a finger along the inside seam and bend the panel. A fabric that feels good as a single layer may become stiff at a folded corner.",
      "Push the sleeves up and lower them again. Record how the cuff returns to the wrist. Match the rib to the weight of the sleeve and agree on the opening after washing."],
      ["Make a care sample", "Keep one sample unwashed and follow the proposed care instructions on a second. Lay them flat, compare the body length and look at the inside face. Record changes in surface texture or loose fibres.",
      "For a brushed hoodie worn over a light tee, try the two together. For loopback, check whether the loops catch on the intended zip or trims. These checks are more informative than comparing fabric names alone."]
    ],
    takeaway: "Ask for both fabrics in the intended colour and compare the same hoodie pattern with the same pocket, hood and rib.",
  },
  {
    id: "MC-INT-014", slug: "garment-costing-sheet",
    title: "How to calculate clothing manufacturing costs per piece",
    category: "Order planning", product: "cargo-pants", service: "clothing-manufacturer-india",
    description: "Build a garment costing sheet from fabric consumption, trims, labour, setup charges and saleable units using an illustrative trouser order.",
    lead: "A useful costing sheet separates what changes with each garment from what you pay once for the order. Keep the units visible. A rate per metre cannot be multiplied by a consumption figure given in kilograms.",
    sections: [
      ["Start with fabric consumption", "In a fictional trouser example, the cutter estimates 1.5 metres per pair at the agreed usable width. At ₹200 per metre, fabric costs ₹300 a pair. Ask whether the estimate includes cutting loss and the actual size mix.",
      "Changing the pocket layout or adding larger sizes may change consumption. Ask for an updated cutting estimate before applying a percentage allowance yourself. Otherwise you may count the same loss twice."],
      ["Add the variable and fixed costs", "Imagine ₹65 for trims, ₹150 for cutting and sewing and ₹35 for finishing and packing. Together with fabric, the variable cost is ₹550 per pair. A ₹6,000 development cost spread over 100 pairs adds ₹60 each.",
      "That gives ₹610 per pair before additional freight and taxes. If the same setup covers 200 pairs, it contributes ₹30 each. Confirm the material and labour rates still apply at that volume. These are calculation examples only."],
      ["Separate factory cost from selling cost", "Add inbound freight and other costs of receiving stock to get your delivered amount. Keep payment fees, outbound fulfilment, marketing and returns on separate rows so you can see what changes when you switch sales channels.",
      "Reconcile the estimate against the final invoice. Record the reason for each difference, such as an extra wash or a replacement button. That record becomes a more reliable starting point for the next order."]
    ],
    takeaway: "Use one row per expense with the unit, rate, quantity, extended cost and whether the charge repeats. Keep separate totals for the first run and reorder.",
  },
  {
    id: "MC-INT-015", slug: "source-clothing-from-india",
    title: "How to source clothing from India for an overseas brand",
    category: "Sourcing", product: "shorts", service: "clothing-manufacturer-india",
    description: "Prepare a remote sampling brief, compare shipping responsibilities and agree on carton details with an Indian garment manufacturer.",
    lead: "Give the supplier a delivery destination and an arrival date in your first message. An order ready at the factory on Friday and an order received at your warehouse on Friday are two different schedules.",
    sections: [
      ["Make a sample review work across time zones", "Send a reference chart with a single unit of measurement. Mark the measurement points on a photo. Ask the supplier to photograph the tape in position on the sample and include the revision number in the frame.",
      "Use photos to resolve placement questions. For colour, texture and fit, allow time for a physical approval sample. Keep one signed reference or a shared record of the agreed sample so later comments refer to the same version."],
      ["Define where each quote ends", "Ask each supplier to state the shipment handover point, who books carriage and which charges the quotation includes. Get packed weights and carton dimensions for a freight estimate. A garment’s unpacked weight alone leaves out volume and packing materials.",
      "Compare the same route and delivery service. Confirm destination requirements with your freight partner before printing labels. Send the final instructions to the factory with the approved packing layout."],
      ["Plan receipt at the warehouse", "Ask for a carton list with style, colour, size and units in each carton. If two warehouses receive stock, make the destination visible on the carton mark and the packing list.",
      "Agree in advance on what to record if a carton arrives damaged or short. Keep the carton number, photographs, counts and receiving date together so both teams can follow the same discrepancy."]
    ],
    takeaway: "Moist Corp ships worldwide. Send the destination city and country, quantity by style and required arrival date so we can discuss the route for your order.",
  },
  {
    id: "MC-INT-016", slug: "clothing-quality-control-checklist",
    title: "Garment quality control checklist for a clothing order",
    category: "Sampling", product: "cargo-pants", service: "delhi-ncr",
    description: "Check measurements, trims, print placement and packing against an approved sample and record issues before dispatch.",
    lead: "Give the person checking the garments three things together — the approved sample, the current measurement chart and the order breakdown. A pair of trousers can match the sample perfectly and still be the wrong size for its carton.",
    sections: [
      ["Before cutting", "Check the fabric reference against the approved colour and finish. Confirm the pattern revision and the size quantities. Mark any directional artwork, nap or panel matching that changes how pieces are laid out.",
      "Write down who can approve a substitution. A new button with the same face diameter may have a different attachment, and a replacement zip may affect the opening."],
      ["During sewing and decoration", "Inspect an early finished piece while the team can still change the operation. Compare pocket height on both sides, test closures and check the inside of seams. Measure the artwork from a fixed seam rather than the edge of a folded garment.",
      "If you find an issue, record the style, size, colour, operation and photograph. Separate the affected pieces, agree on a correction and inspect the corrected work before releasing it."],
      ["Before dispatch", "Check garments across the ordered sizes and colours using the inspection plan agreed with the supplier. Record target and actual measurements. Inspect the first and last cartons as well as the garments presented for review.",
      "Match neck labels, size stickers and carton counts to the order sheet. Use a discrepancy log with the date, item, expected result, actual result, corrective action and person signing off."]
    ],
    takeaway: "Example record — size M, pocket opening target 16 cm, actual 15 cm. Compare with the agreed tolerance, record the decision and check the corrected piece.",
  },
  {
    id: "MC-INT-017", slug: "first-clothing-collection-plan",
    title: "How to plan a first clothing collection from sample to launch",
    category: "Order planning", product: "sweatshirts", service: "clothing-manufacturer-startups",
    description: "Use a backwards launch calendar to separate sample development, fit changes, production, shipping and stock checks.",
    lead: "Begin with the first day you need stock in hand. Then work backwards through receiving, freight, factory production, approvals and sample development. Put a person’s name next to every decision that could hold up the next step.",
    sections: [
      ["Choose the smallest useful range", "Write the purpose of each garment beside it. A tee for daily wear and a coordinating sweatshirt may have distinct roles. Two nearly identical tees can divide the same demand while committing you to two patterns.",
      "At Moist Corp each style starts at 100 units. Confirm whether your proposed colourways or artwork changes affect that minimum. Add size quantities before you decide how many product photos you need."],
      ["Build a calendar with separate approvals", "Imagine your launch falls on the 20th and the warehouse needs five full days for checks and packing. Stock should arrive by the 15th at the latest. Subtract the confirmed transit time to get the dispatch deadline.",
      "Ask the manufacturer to work back from dispatch. Moist Corp offers production under 30 days and sample development within 72 hours. Leave space for courier time, your own fit review and any second sample. Agree on what starts the production clock."],
      ["Decide what can happen in parallel", "Write product descriptions while samples are in development, but wait for the approved measurements before publishing a size chart. Prepare a packing layout while labels are being sampled, then check it against a finished garment.",
      "If an approval slips, update the receiving date and check which launch commitments depend on it. Decide in advance whether one delayed style can be released separately."]
    ],
    takeaway: "Use these calendar columns — milestone, owner, latest decision date, confirmed date and what happens if it slips.",
  },
  {
    id: "MC-INT-018", slug: "garment-sample-fit-review",
    title: "How to review a garment sample and send clear fit comments",
    category: "Sampling", product: "shorts", service: "activewear",
    description: "Turn fitting notes into measurable changes with a repeatable movement test and a revision example for training shorts.",
    lead: "A comment such as “too tight” tells a pattern maker where to start asking questions. A photograph, the movement that caused the problem and the actual garment measurement can point to a specific change.",
    sections: [
      ["Record the starting condition", "Label the sample with its size and revision. State whether it has been washed. Measure it flat on the same surface using the points in your spec sheet. Note how long elasticated parts have rested before measuring.",
      "Photograph the front, back and side at a consistent height. Ask the wearer to describe where the garment feels restrictive before offering a solution."],
      ["Separate movement from appearance", "For training shorts, stand, sit, squat and take a long step. Check whether the waistband moves, the pocket opens or the hem catches on the thigh. Repeat with a phone in the pocket if that is how the garment will be used.",
      "If the hem pulls up only during a squat, photograph that position. A longer inseam might change the standing appearance without resolving the restriction. Ask the sample team to evaluate the opening and rise as well."],
      ["Send one revision sheet", "An example note might read “Sample S02, medium, unwashed. Leg opening measures 30 cm flat. Please trial 31 cm, keep inseam unchanged and repeat the squat check.” Mark the point on the photograph.",
      "List details that are already approved. When the next sample arrives, check the requested adjustment and any neighbouring seam it could have affected. Record the final approved revision against the order."]
    ],
    takeaway: "One row per change works well — sample ID, observation, current measurement, requested trial, photograph and decision.",
  },
];

export const fieldGuides = entries.map(entry => {
  const product = getProduct(entry.product)!;
  return { ...entry, date: "2026-12-16", image: { src: product.images[0], alt: product.name + " by Moist Corp" } };
});
