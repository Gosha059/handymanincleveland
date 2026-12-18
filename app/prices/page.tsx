import { Breadcrumbs } from "../../components/Seo";
import PriceTabs from "../../components/PriceTabs";
import { getPrices } from "../../lib/prices";
import { pageMeta } from "../../lib/seo";
import { brand } from "../../lib/business";
import "./prices.css";

export const metadata = pageMeta({
  title: "Service Prices | " + brand,
  description: "Explore handyman pricing by job in Cleveland. Compare repair tasks, see what each job covers and request a free estimate for your home.",
  path: "/prices/",
});

export default async function Prices() {
  const groups = await getPrices();
  return (
    <div className="wrap page-body">
      <Breadcrumbs items={[["Prices", "/prices/"]]} />
      <h1>Service prices</h1>
      <p className="lead">Choose a service to see what each job covers. Request a free estimate for the exact cost of your project.</p>
      <PriceTabs groups={groups} />
    </div>
  );
}
