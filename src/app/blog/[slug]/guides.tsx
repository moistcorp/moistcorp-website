import Link from "next/link";

export function ChoosingFactory() {
  return <>
    <p>Start with one garment you intend to sell. Send the same brief to each clothing manufacturer, ask for an itemised quote and compare a finished sample against your brief. A factory’s ability to reproduce that garment is more useful to you than the number of styles in its catalogue.</p>

    <h2>Which factory will actually make your order?</h2>
    <p>Ask where the fabric will be sourced, where the garment will be cut and sewn, and who will approve the print. A manufacturer may handle these steps at different sites. Ask who will take responsibility if a print arrives late or a fabric changes between sampling and production.</p>
    <p>Moist Corp manufactures clothing in India through our own factories in Delhi NCR and partner factories in Tirupur. If your brand needs a particular audit or certificate, ask for documentation covering the proposed site and process before you commit. You can see the different stages on <Link href="/infrastructure">our factory floor</Link>.</p>

    <h2>What should you send for a quote?</h2>
    <p>A tech pack is the set of instructions a factory uses to make your garment. If you’re still developing one, send clear front and back photos, measurements from a garment you like and a list of the decisions you need help making. Here’s an example you can adapt.</p>
    <blockquote>We’re developing 100 oversized cotton T-shirts in one colour, sizes S to XL, for delivery to Bengaluru. We want a ribbed neck, a small chest print, a large back print and our own neck label. We have artwork and a reference tee. Could you quote sampling, bulk production, packing and freight separately? Please suggest two fabric weights and confirm the earliest date we could receive a sample.</blockquote>
    <p>Add a target delivery date and the print dimensions. A back graphic 30 cm wide and a small neck print can look similar in a scaled mock-up. The factory needs the actual dimensions to price the work.</p>

    <h2>How to compare two quotes</h2>
    <ul>
      <li><strong>Materials.</strong> Match fibre composition, fabric weight, knit, wash and trims. Ask what the supplier will do if the quoted fabric becomes unavailable.</li>
      <li><strong>Development.</strong> Ask how many sample revisions the price includes and whether any sample fee is credited against a production order.</li>
      <li><strong>Quantity.</strong> Confirm the minimum per style and any separate colour or fabric minimums. Check the price at the quantity you can actually sell.</li>
      <li><strong>Delivery.</strong> Ask which taxes, labels, packaging and freight charges are included. Divide the total payable by the same number of garments in both quotes.</li>
    </ul>
    <p>For example, a hypothetical ₹40 difference per garment adds up to ₹4,000 on 100 pieces. If the lower quote excludes ₹5,000 of printing and packing included in the other offer, it costs ₹1,000 more overall.</p>

    <h2>What to approve before cutting starts</h2>
    <p>Keep one dated sample and a written record of the approved measurements, acceptable variations, artwork position and finish. Ask the factory to keep a matching reference. If you request a shorter sleeve after the fitting, put the revised length in the record before approving the next sample.</p>
    <p>Moist Corp’s production timeline is under 30 days. Ask us to confirm when that period starts for your garment and allow separately for sample changes and shipping. To get started, <Link href="/contact">send us your brief</Link> with the garment, quantity and destination.</p>
  </>;
}

export function OrderPlanning() {
  return <>
    <p>MOQ means minimum order quantity. At Moist Corp the minimum is 100 units per style. If you want one T-shirt style and one hoodie style, plan for at least 100 of each, or 200 garments in total. A 50/50 split between those products would fall short.</p>
    <h2>Can you split 100 pieces across sizes?</h2>
    <p>Send the size breakdown you want with the enquiry and ask the manufacturer to confirm it. Start with orders for a similar fit, a preorder list or measurements from customers who tried the sample. A size labelled M in a fitted T-shirt can fit very differently from M in a dropped-shoulder cut.</p>
    <p>Here’s an illustrative order for a single style in one colour. These quantities show the arithmetic. Your customers’ measurements should determine the split.</p>
    <table>
      <caption>Example order for one T-shirt style</caption>
      <thead><tr><th scope="col">Size</th><th scope="col">Share</th><th scope="col">Units</th></tr></thead>
      <tbody>{[["S", 15], ["M", 35], ["L", 30], ["XL", 20]].map(([size, units]) =>
        <tr key={size}><th scope="row">{size}</th><td>{units}%</td><td>{units}</td></tr>)}</tbody>
      <tfoot><tr><th scope="row">Total</th><td>100%</td><td>100</td></tr></tfoot>
    </table>
    <p>If your preorders include 24 size M and 12 size L, this plan leaves 11 medium and 18 large garments for later sales. Looking at that balance before placing the order can expose a shortage that the total of 100 hides.</p>

    <h2>What changes if you want two colours?</h2>
    <p>Suppose you want 60 black and 40 cream T-shirts. You now have eight colour and size combinations to stock across four sizes. Ask whether the fabric is available in both colours, whether dyeing has its own minimum and whether the print needs a different ink or underbase on black.</p>
    <p>Get approval for the proposed split in writing. If the smaller colour run is impractical, ask about an available fabric colour or start with one colour and use the first sales to plan a reorder.</p>

    <h2>How much stock will be available to sell?</h2>
    <p>If you set aside two pieces for photography and three for gifting, you have 95 units for sale. To work out how much production spend each sale must recover, divide the full order cost by 95. Keep a record of which sizes you set aside, too.</p>
    <p>For a real order of this scale, see <Link href="/case-studies/grantiro">the 100 pairs of pants we manufactured for Grantiro</Link>. The size and colour examples above are planning exercises, separate from Grantiro’s order.</p>
    <h2>What to ask before you reorder</h2>
    <p>Confirm whether a repeat run has the same minimum, how long the fabric will remain available and whether the factory can retain the approved pattern and print files. Compare sales by size with the number of days each size was in stock. A size that sold out in two days may have had much higher demand than the sales total suggests.</p>
    <p>Read more about <Link href="/blog/inventory-financial-risk-apparel-brands">inventory risk for clothing brands</Link> or <Link href="/contact">send us your proposed size split</Link> for review.</p>
  </>;
}

export function FabricWeight() {
  return <>
    <p>GSM means grams per square metre. It tells you how much a given area of fabric weighs. For a T-shirt, start by choosing the fit and feel you want, then compare two fabric weights in the same pattern. The way the sleeve hangs or the hem folds can settle a decision that a swatch alone can’t.</p>

    <h2>180, 220 or 260 GSM?</h2>
    <p>These are starting points for sampling. The comparisons assume a similar fibre, knit and finish. A different knit can change the feel even when the GSM stays the same.</p>
    <table>
      <caption>What to check on a T-shirt sample</caption>
      <thead><tr><th scope="col">Weight</th><th scope="col">Try it for</th><th scope="col">Check first</th></tr></thead>
      <tbody>
        <tr><th scope="row">180 GSM</th><td>A lighter everyday tee</td><td>Opacity in the lightest colour</td></tr>
        <tr><th scope="row">220 GSM</th><td>A relaxed cotton tee</td><td>Drape at the shoulder and hem</td></tr>
        <tr><th scope="row">260 GSM</th><td>A heavier graphic tee</td><td>Sleeve shape and comfort with the print</td></tr>
      </tbody>
    </table>
    <p>A square metre of 260 GSM fabric weighs 80 grams more than the same area of 180 GSM fabric. That difference won’t tell you the weight of the finished shirt. A longer body, wider sleeves, neck rib and a large print all affect what ends up on the scale.</p>

    <h2>Why two fabrics with the same GSM feel different</h2>
    <p>Turn the sample inside out. French terry has loops on the inside, while single jersey has a different knit structure and a smoother back. Compare how each feels against the skin. Then hold the fabric by one corner and watch how readily it folds. Ask for the fibre composition and finishing process alongside the weight.</p>
    <p>For <Link href="/case-studies/alienkind">Alienkind’s merchandise collection</Link>, Moist Corp used 260 GSM cotton French terry, screen printed the artwork and finished the garments with a softener and silicone wash. The brief called for a substantial T-shirt that still felt soft. The wash and the knit were part of that decision.</p>

    <h2>How to run a side-by-side wear test</h2>
    <ol>
      <li>Use the same size, pattern and colour for both samples. Mark them A and B and take a front and side photo of each on the same person.</li>
      <li>Check the neck opening, shoulder drop, sleeve angle and whether the hem stands away from the body. Try the tee seated as well as standing.</li>
      <li>Print the intended artwork at its actual size. A large solid back print can change how a lightweight panel bends.</li>
      <li>Measure chest width and body length before and after washing according to the proposed care instructions. Use the same measurement points each time.</li>
    </ol>
    <p>If a 70 cm body measures 68.6 cm after washing, the length has reduced by 2%. Agree with your manufacturer on the acceptable change for your style before bulk production.</p>
    <p>Browse our <Link href="/products/t-shirts">T-shirt fabric and fit options</Link> or <Link href="/contact?product=T-shirt%20fabric%20samples">request a fabric comparison</Link>. Include a photo of the fit you want and the approximate artwork size.</p>
  </>;
}
