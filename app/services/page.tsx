import { ServiceGrid } from "../../components/Cards";
import { Estimate } from "../../components/Contact";
import { Breadcrumbs } from "../../components/Seo";
import { pageMeta } from "../../lib/seo";
import { brand } from "../../lib/business";

export const metadata = pageMeta({
  title: "Home Repair Services | " + brand,
  description: "Explore six types of home repair and maintenance in Cleveland. Check common jobs, see what to include in a request and ask for a free estimate.",
  path: "/services/",
});

export default function Services() {
  return (
    <>
      <div className="wrap page-body">
        <Breadcrumbs items={[["Services", "/services/"]]} />
        <h1>Handyman services</h1>
        <p className="lead">Find the right service for your Cleveland home, or send a list of repairs for several rooms in one request.</p>
        <ServiceGrid />
      </div>
      <Estimate />
    </>
  );
}
