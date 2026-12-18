import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowUpRight, Check } from "lucide-react";
import { services } from "../../../lib/content";
import { brand } from "../../../lib/business";
import { pageMeta, siteUrl } from "../../../lib/seo";
import { Breadcrumbs, StructuredData } from "../../../components/Seo";
import { Estimate, Questions } from "../../../components/Contact";

type DetailProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return services.map(({ slug }) => ({ slug }));
}

async function getService(params: DetailProps["params"]) {
  const { slug } = await params;
  const service = services.find(item => item.slug === slug);
  if (!service) notFound();
  return service;
}

export async function generateMetadata({ params }: DetailProps) {
  const service = await getService(params);
  return pageMeta({
    title: service.title + " | " + brand,
    description: service.summary + " Request a free estimate in Cleveland, Ohio.",
    path: "/services/" + service.slug + "/",
    image: "/images/" + service.slug + ".webp",
  });
}

export default async function ServicePage({ params }: DetailProps) {
  const service = await getService(params);
  const path = "/services/" + service.slug + "/";
  const image = "/images/" + service.slug + ".webp";
  return (
    <>
      <StructuredData data={{
        "@context": "https://schema.org", "@type": "Service",
        name: service.title, description: service.summary, url: siteUrl + path,
        image: siteUrl + image, areaServed: "Cleveland, Ohio",
        provider: { "@id": siteUrl + "/#business" },
      }} />
      <div className="wrap page-body">
        <Breadcrumbs items={[["Services", "/services/"], [service.title, path]]} />
        <div className="split service-intro">
          <div>
            <h1>{service.title} in Cleveland</h1>
            <p className="lead">{service.intro}</p>
            <a className="btn primary" href="#contact">Get a free estimate <ArrowUpRight size={20} /></a>
          </div>
          <Image src={image} alt={service.title} width={621} height={412} preload sizes="(max-width: 760px) 90vw, 560px" />
        </div>
        <div className="split job-details">
          <section>
            <h2>Common requests</h2>
            <ul>{service.tasks.map(task => <li key={task}><Check size={19} />{task}</li>)}</ul>
          </section>
          <section>
            <h2>Before you book</h2>
            <Questions items={service.faq} />
          </section>
        </div>
      </div>
      <Estimate service={service.title} />
    </>
  );
}
