import { knownPage, knownSource } from "@/lib/metrics";

export async function POST(request: Request) {
  const headers = request.headers;
  if (headers.get("sec-fetch-site") !== "same-origin" || !headers.has("content-length") || Number(headers.get("content-length")) > 512) {
    return new Response(null, { status: 403 });
  }
  try {
    const text = await request.text();
    if (text.length > 512) throw new Error();
    const data = JSON.parse(text);
    const path = knownPage(data.path);
    const source = knownSource(data.source);
    const { event, value } = data;
    if (!path || !source || !["view", "LCP", "INP", "CLS"].includes(event)) throw new Error();
    if (event !== "view" && (!Number.isFinite(value) || value < 0 || value > 600000)) throw new Error();
    console.info("site-metric", JSON.stringify({ event, path, source, value: event === "view" ? undefined : value }));
    return new Response(null, { status: 204 });
  } catch {
    return new Response(null, { status: 400 });
  }
}
