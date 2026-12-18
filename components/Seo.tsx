import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { siteUrl } from "../lib/seo";

export function StructuredData({ data }: { data: Record<string, unknown> }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify(data).replace(/</g, "\\u003c"),
  }} />;
}

export function Breadcrumbs({ items }: { items: [string, string][] }) {
  const links = [["Home", "/"], ...items];
  return (
    <nav aria-label="Breadcrumb" className="breadcrumbs">
      <StructuredData data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: links.map(([name, url], index) => ({
          "@type": "ListItem", position: index + 1, name, item: siteUrl + url,
        })),
      }} />
      {links.map(([name, url], index) => (
        index === links.length - 1
          ? <span key={url} aria-current="page">{name}</span>
          : <Link key={url} href={url}>{name}<ChevronRight size={14} /></Link>
      ))}
    </nav>
  );
}
