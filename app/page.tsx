import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, MapPin, MessageSquare } from "lucide-react";
import { ServiceGrid } from "../components/Cards";
import { Estimate, ServiceArea } from "../components/Contact";
import Gallery from "../components/Gallery";
import Reviews from "../components/Reviews";
import { brand, phone } from "../lib/business";
import ServiceReveal from "../components/ServiceReveal";
import { pageMeta } from "../lib/seo";

export const metadata = pageMeta({
  title: brand + " | Home Repairs & Maintenance",
  description: "Need a handyman in Cleveland, Ohio? Get a free estimate for drywall repairs, door adjustments, plumbing, yard cleanup and other jobs around your home.",
  path: "/",
});

export default function Home() {
  return (
    <>
      <section className="hero">
        <Image className="hero-image" src="/images/handyman.webp"
          alt="A handyman adjusting a kitchen cabinet hinge with a cordless drill" fill preload sizes="100vw" />
        <div className="wrap hero-inner">
          <div className="hero-copy">
            <span className="kicker"><MapPin size={18} strokeWidth={2.5} />Cleveland, Ohio</span>
            <h1>Your local<br /><em>handyman.</em></h1>
            <p>From patching drywall to fixing a leaky faucet, we take care of the jobs on your home repair list.</p>
            <div className="actions">
              <a className="btn primary" href="#contact">Get a free estimate <ArrowUpRight size={20} /></a>
              <a className="btn outline" href={"sms:" + phone}><MessageSquare size={18} />Text us</a>
            </div>
          </div>
        </div>
      </section>
      <section className="wrap section services" id="services">
        <div className="section-head">
          <h2>Our services</h2>
          <Link className="text-link" href="/services/">View all services <ArrowRight size={20} /></Link>
        </div>
        <ServiceReveal>
          <ServiceGrid heading="h3" />
        </ServiceReveal>
      </section>
      <Gallery />
      <Estimate />
      <Reviews />
      <ServiceArea />
    </>
  );
}
