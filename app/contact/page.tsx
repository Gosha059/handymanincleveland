import { ContactDetails, ServiceArea } from "../../components/Contact";
import EstimateForm from "../../components/EstimateForm";
import { Breadcrumbs } from "../../components/Seo";
import { pageMeta } from "../../lib/seo";
import { brand, displayPhone } from "../../lib/business";

export const metadata = pageMeta({
  title: "Contact " + brand + " | Free Estimates",
  description: "Call or text " + displayPhone + " to discuss a repair in Cleveland, Ohio. Send a description or photos by WhatsApp and request a free estimate.",
  path: "/contact/",
});

export default function Contact() {
  return (
    <>
      <div className="wrap page-body" id="contact">
        <Breadcrumbs items={[["Contact", "/contact/"]]} />
        <div className="split contact-page">
          <div>
            <h1>Get in touch</h1>
            <p className="lead">Have a repair in mind? Reach out with your ZIP code and a few details about the job.</p>
            <ContactDetails />
          </div>
          <section className="estimate contact-panel">
            <h2>Get a free estimate</h2>
            <EstimateForm />
          </section>
        </div>
      </div>
      <ServiceArea />
    </>
  );
}
