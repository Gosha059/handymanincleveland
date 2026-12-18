import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, ArrowRight } from "lucide-react";
import { posts, services } from "../lib/content";

export function ServiceGrid({ heading: Heading = "h2" }: { heading?: "h2" | "h3" }) {
  return (
    <div className="grid services-grid">
      {services.map(({ title, slug, summary }) => (
        <Link className="service-card" href={"/services/" + slug + "/"} key={slug}>
          <Image src={"/images/" + slug + ".webp"} width={621} height={412} alt=""
            sizes="(max-width: 620px) 94vw, (max-width: 960px) 44vw, 385px" />
          <div className="card-label">
            <Heading>{title}</Heading><ArrowUpRight size={22} />
          </div>
          <p>{summary}</p>
        </Link>
      ))}
    </div>
  );
}

export function BlogCards() {
  return (
    <div className="grid posts">
      {posts.map(post => (
        <Link key={post.slug} className="post" href={"/blog/" + post.slug + "/"}>
          <div className="post-photo">
            <Image src={"/images/" + post.serviceSlug + ".webp"} width={621} height={412} alt=""
              sizes="(max-width: 620px) 94vw, (max-width: 960px) 44vw, 385px" />
          </div>
          <span className="kicker">{post.category}</span>
          <h2>{post.title}</h2>
          <p>{post.summary}</p>
          <span className="text-link">Read article <ArrowRight size={18} /></span>
        </Link>
      ))}
    </div>
  );
}
