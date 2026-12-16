"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { useReportWebVitals } from "next/web-vitals";
import { referralSource } from "@/lib/attribution";

let landing = "";
let lastPage = "";
let previous = "";

export function attribution() {
  if (navigator.doNotTrack === "1" || ("globalPrivacyControl" in navigator && navigator.globalPrivacyControl)) return;
  return { landing: landing || location.pathname, previous, source: referralSource(document.referrer) };
}

function report(event: string, path: string, value?: number) {
  const info = attribution();
  if (!info || !navigator.sendBeacon) return;
  navigator.sendBeacon("/api/metrics", JSON.stringify({ event, path, source: info.source, value }));
}

function vitals({ name, value }: { name: string; value: number }) {
  if (["LCP", "CLS", "INP"].includes(name)) report(name, landing || location.pathname, value);
}

export function Traffic() {
  const path = usePathname();
  useReportWebVitals(vitals);
  useEffect(() => {
    if (lastPage === path) return;
    landing ||= path;
    previous = lastPage;
    lastPage = path;
    report("view", path);
  }, [path]);
  return null;
}
