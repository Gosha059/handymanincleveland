"use client";

import type { PriceGroup } from "../lib/prices";
import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

const dollars = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

export default function PriceTabs({ groups }: { groups: PriceGroup[] }) {
  const [active, setActive] = useState(0);
  function navigate(event: React.KeyboardEvent<HTMLDivElement>) {
    const count = groups.length;
    const destinations: Record<string, number> = {
      ArrowLeft: (active + count - 1) % count,
      ArrowRight: (active + 1) % count,
      Home: 0,
      End: count - 1,
    };
    const next = destinations[event.key];
    if (next === undefined) return;
    event.preventDefault();
    setActive(next);
    event.currentTarget.querySelectorAll("button")[next]?.focus();
  }

  return (
    <>
      <div className="price-tabs" role="tablist" aria-label="Service categories" onKeyDown={navigate}>
        {groups.map(({ slug, title }, index) => (
          <button key={slug} type="button" role="tab" id={"tab-" + slug}
            aria-selected={index === active} aria-controls={"prices-" + slug}
            tabIndex={index === active ? 0 : -1} onClick={() => setActive(index)}>
            {title}
          </button>
        ))}
      </div>
      {groups.map(({ slug, title, items }, index) => (
        <section key={slug} role="tabpanel" id={"prices-" + slug} aria-labelledby={"tab-" + slug}
          hidden={index !== active} tabIndex={0} className="price-panel">
          <table>
            <caption className="sr-only">{title} prices</caption>
            <thead><tr><th scope="col">Job</th><th scope="col">What’s included</th><th scope="col">Price</th></tr></thead>
            <tbody>
              {items.map(item => (
                <tr key={item.id}>
                  <th scope="row">{item.name}</th>
                  <td>{item.description}</td>
                  <td>{item.priceCents == null ? "On request" : dollars.format(item.priceCents / 100)}
                    <small>per {item.unit}</small>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="price-actions">
            <Link className="text-link" href={"/services/" + slug + "/"}>{title} details</Link>
            <Link className="btn primary" href={"/services/" + slug + "/#contact"}>Get a free estimate <ArrowUpRight size={18} /></Link>
          </div>
        </section>
      ))}
    </>
  );
}
