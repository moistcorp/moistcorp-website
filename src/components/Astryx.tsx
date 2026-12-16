"use client";

import Link from "next/link";
import { LinkProvider } from "@astryxdesign/core/Link";
import { Theme } from "@astryxdesign/core/theme";
import { neutralTheme } from "@astryxdesign/theme-neutral/built";
import { BreadcrumbItem, Breadcrumbs } from "@astryxdesign/core/Breadcrumbs";

export { Button } from "@astryxdesign/core/Button";
export { Collapsible } from "@astryxdesign/core/Collapsible";

export function SiteTheme({ children }: { children: React.ReactNode }) {
  return (
    <Theme theme={neutralTheme} mode="light">
      <LinkProvider component={Link}>{children}</LinkProvider>
    </Theme>
  );
}

type TrailProps = { parent: string; href: string; current: string; dark?: boolean };

export function PageTrail({ parent, href, current, dark = false }: TrailProps) {
  return (
    <Theme theme={neutralTheme} mode={dark ? "dark" : "light"}>
      <Breadcrumbs>
        <BreadcrumbItem href="/">Home</BreadcrumbItem>
        <BreadcrumbItem href={href}>{parent}</BreadcrumbItem>
        <BreadcrumbItem isCurrent>{current}</BreadcrumbItem>
      </Breadcrumbs>
    </Theme>
  );
}
