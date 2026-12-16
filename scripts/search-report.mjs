// Read newline-delimited application logs from stdin. No raw visitor data is needed.
import { createInterface } from "node:readline";
const totals = new Map();
const vitals = new Map();
for await (const line of createInterface({ input: process.stdin })) {
  const match = line.match(/site-metric (\{[^}]+\})/);
  if (!match) continue;
  const row = JSON.parse(match[1]);
  const key = [row.source, row.path || row.landing].join(" ");
  if (row.event === "view" || row.event === "enquiry") {
    const counts = totals.get(key) || { view: 0, enquiry: 0 };
    counts[row.event]++;
    totals.set(key, counts);
  } else {
    const metric = row.path + " " + row.event;
    if (!vitals.has(metric)) vitals.set(metric, []);
    vitals.get(metric).push(row.value);
  }
}
console.table(Object.fromEntries(totals));
console.table(Object.fromEntries([...vitals].map(([name, values]) => [
  name, { count: values.length, p75: values.sort((a,b) => a-b)[Math.ceil(values.length * .75) - 1] },
])));
