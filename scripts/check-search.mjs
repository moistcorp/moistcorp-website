import assert from "node:assert/strict";
import { existsSync } from "node:fs";

const base = process.argv[2] || "http://localhost:3000";
const origin = "https://moistcorp.com";
async function get(path) {
  const response = await fetch(base + path, { headers: { "User-Agent": "Googlebot" }, redirect: "manual" });
  assert.equal(response.status, 200, path + " returned " + response.status);
  return response.text();
}
const map = await get("/sitemap.xml");
const routes = [...map.matchAll(/<loc>(.*?)<\/loc>/g)].map(([,url]) => {
  assert.equal(new URL(url).origin, origin);
  return new URL(url).pathname;
});
assert.equal(new Set(routes).size, routes.length);
const rss = await get("/feed.xml");
const robots = await get("/robots.txt");
assert(robots.includes("Sitemap: " + origin + "/sitemap.xml"));
const links = new Map(), titles = new Set(), descriptions = new Set();
for (const route of routes) {
  const html = await get(route);
  const canonical = html.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert(canonical && new URL(canonical).pathname === route && new URL(canonical).origin === origin, route + " canonical");
  assert(!html.includes('name="robots" content="noindex'), route);
  assert.equal((html.match(/<h1[ >]/g)||[]).length,1,route);
  const title = html.match(/<title>(.*?)<\/title>/)?.[1];
  const description = html.match(/<meta name="description" content="([^"]+)"/)?.[1];
  assert(title && !titles.has(title), route + " duplicate/missing title");
  assert(description && !descriptions.has(description), route + " duplicate/missing description");
  titles.add(title);
  descriptions.add(description);
  const schemas = [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map(m => JSON.parse(m[1]));
  assert(schemas.some(s => s["@type"] === "Organization"), route);
  if (route.startsWith("/blog/")) {
    assert(rss.includes("<link>" + origin + route + "</link>"),route);
    assert(schemas.some(s => s["@graph"]?.some(node => node["@type"] === "BlogPosting")),route);
  }
  if (route === "/") assert(!html.includes('class="reading-list"'));
  for (const [,src] of html.matchAll(/<meta property="og:image" content="([^"]+)"/g)) {
    assert(existsSync("public" + decodeURIComponent(new URL(src).pathname)), src);
  }
  links.set(route, [...html.matchAll(/<a [^>]*href="(\/[^"]*)"/g)].map(m => new URL(m[1], origin).pathname));
}
const reached = new Set(["/"]);
for (const route of reached) for (const target of links.get(route) || []) reached.add(target);
for (const route of routes) assert(reached.has(route), "Orphan page " + route);
for (const path of reached) if (!links.has(path)) await get(path);
console.log(routes.length, "indexable pages reachable from home.", reached.size, "internal destinations verified.");
