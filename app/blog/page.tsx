import { BlogCards } from "../../components/Cards";
import { Breadcrumbs } from "../../components/Seo";
import { pageMeta } from "../../lib/seo";
import { brand } from "../../lib/business";

export const metadata = pageMeta({
  title: "Home Repair Blog | " + brand,
  description: "Read practical home maintenance guides for Cleveland homeowners. Learn what to check before a door adjustment, a drywall patch or a gutter cleaning.",
  path: "/blog/",
  image: "/images/entry.webp",
});

export default function Blog() {
  return (
    <div className="wrap page-body">
      <Breadcrumbs items={[["Blog", "/blog/"]]} />
      <h1>Home repair blog</h1>
      <p className="lead">Practical tips for looking after your home through Cleveland’s changing seasons.</p>
      <BlogCards />
    </div>
  );
}
