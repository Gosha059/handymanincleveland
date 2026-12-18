import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { posts } from "../../../lib/content";
import { brand } from "../../../lib/business";
import { pageMeta, siteUrl } from "../../../lib/seo";
import { Breadcrumbs, StructuredData } from "../../../components/Seo";

type DetailProps = { params: Promise<{ slug: string }> };

export const dynamicParams = false;

export function generateStaticParams() {
  return posts.map(({ slug }) => ({ slug }));
}

async function getArticle(params: DetailProps["params"]) {
  const { slug } = await params;
  const article = posts.find(item => item.slug === slug);
  if (!article) notFound();
  return article;
}

export async function generateMetadata({ params }: DetailProps) {
  const article = await getArticle(params);
  return pageMeta({
    title: article.title + " | " + brand,
    description: article.summary,
    path: "/blog/" + article.slug + "/",
    image: "/images/" + article.serviceSlug + ".webp",
    type: "article",
  });
}

export default async function ArticlePage({ params }: DetailProps) {
  const article = await getArticle(params);
  const path = "/blog/" + article.slug + "/";
  const image = "/images/" + article.serviceSlug + ".webp";
  return (
    <article className="wrap page-body article">
      <StructuredData data={{
        "@context": "https://schema.org", "@type": "BlogPosting",
        headline: article.title, description: article.summary,
        mainEntityOfPage: siteUrl + path, image: siteUrl + image,
        publisher: { "@id": siteUrl + "/#business" },
      }} />
      <Breadcrumbs items={[["Blog", "/blog/"], [article.title, path]]} />
      <h1>{article.title}</h1>
      <p className="lead">{article.summary}</p>
      <Image src={image} alt={article.category} width={621} height={412} preload sizes="(max-width: 820px) 92vw, 760px" />
      {article.sections.map(({ heading, paragraphs }) => (
        <section key={heading}>
          <h2>{heading}</h2>
          {paragraphs.map(text => <p key={text}>{text}</p>)}
        </section>
      ))}
      <div className="article-actions">
        <Link href={"/services/" + article.serviceSlug + "/"} className="text-link">{article.category}<ArrowRight size={18} /></Link>
        <Link href="/contact/" className="btn primary">Request an estimate</Link>
      </div>
    </article>
  );
}
