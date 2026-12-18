import Link from "next/link";
import { ArrowUpRight, ChevronDown, MapPin, MessageSquare, Phone } from "lucide-react";
import { brand, counties, displayPhone, phone } from "../lib/business";
import EstimateForm from "./EstimateForm";
import { Brand, SocialLinks } from "./Brand";

export function ContactDetails() {
  return (
    <address className="contact-details">
      <a href={"tel:" + phone}><Phone size={20} />{displayPhone}</a>
      <a href={"sms:" + phone}><MessageSquare size={20} />Send a text</a>
      <span><MapPin size={20} />Cleveland, Ohio</span>
      <SocialLinks />
    </address>
  );
}

export function Estimate({ service }: { service?: string }) {
  return (
    <section className="estimate" id="contact" aria-labelledby="estimate-title">
      <div className="wrap split section">
        <div>
          <h2 id="estimate-title">Get a free estimate</h2>
          <p>Tell us what needs fixing and how to reach you. You can attach a photo when WhatsApp opens.</p>
        </div>
        <EstimateForm service={service} />
      </div>
    </section>
  );
}

export function ServiceArea() {
  return (
    <section className="area" id="counties">
      <div className="wrap split section">
        <div>
          <h2>Greater Cleveland</h2>
          <p>Send your ZIP code to check availability at your address.</p>
          <a className="text-link" href="#contact">Request an estimate <ArrowUpRight size={18} /></a>
        </div>
        <ul className="counties" aria-label="Greater Cleveland counties">
          {counties.map(name => <li key={name}>{name} County</li>)}
        </ul>
      </div>
    </section>
  );
}

const questions = [
  { question: "How do I get a free estimate?", answer: <>Call, text or fill out the <Link href="/contact/">estimate form</Link>. Include your ZIP code and a short description of the repair.</> },
  { question: "What areas do you serve?", answer: "We’re based in Cleveland, Ohio. Tell us your ZIP code so we can confirm whether we can visit your address." },
  { question: "Can I request several repairs at once?", answer: <>Yes. Send one list of the <Link href="/services/">services</Link> you need, grouped by room if possible. We’ll help you plan the visit.</> },
  { question: "Can I send photos of the job?", answer: "Yes. Text us or attach a photo in WhatsApp. One wide shot and a close-up of the problem are usually enough to get started." },
];

export function Questions({ items = questions }: { items?: { question: string; answer: React.ReactNode }[] }) {
  return (
    <div className="questions">
      {items.map(({ question, answer }) => (
        <details key={question}>
          <summary>{question}<ChevronDown size={20} /></summary>
          <p>{answer}</p>
        </details>
      ))}
    </div>
  );
}

export function Footer() {
  return (
    <footer className="footer" id="contact-info">
      <div className="wrap">
        <div className="split">
          <section>
            <h2>Contact information</h2>
            <ContactDetails />
          </section>
          <section>
            <h2>Frequently asked questions</h2>
            <Questions />
          </section>
        </div>
        <div className="footer-bar">
          <Brand />
          <nav aria-label="Footer">
            <Link href="/services/">Services</Link>
            <Link href="/prices/">Prices</Link>
            <Link href="/blog/">Blog</Link>
            <Link href="/contact/">Contact</Link>
          </nav>
          <small>© {new Date().getFullYear()} {brand}</small>
        </div>
      </div>
    </footer>
  );
}
