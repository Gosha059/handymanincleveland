export const brand = "Handyman In Cleveland";
export const displayPhone = "(216)505-1111";
export const phone = "+1" + displayPhone.replace(/\D/g, "");
export const whatsapp = "https://wa.me/" + phone.slice(1);
export const telegram = "https://t.me/" + phone;
export const facebook = process.env.NEXT_PUBLIC_FACEBOOK_URL;

export const counties = ["Cuyahoga", "Lake", "Geauga", "Lorain", "Medina", "Ashtabula"];

// Replace these examples with approved customer feedback before removing the sample labels.
export interface Review {
  quote: string;
  author: string;
  service?: string;
  sample?: boolean;
  rating?: 1 | 2 | 3 | 4 | 5;
}

export const reviews: Review[] = [
  {
    quote: "Our back door used to stick every time it rained. Now it closes with one hand, and the draft is gone.",
    author: "Alex R.",
    service: "Door adjustment",
    rating: 5,
    sample: true,
  },
  {
    quote: "The drywall patch blends right into the hallway. Even with the afternoon sun on that wall, I can’t find the old dent.",
    author: "Jamie T.",
    service: "Drywall repair",
    rating: 5,
    sample: true,
  },
  {
    quote: "The new pulls line up perfectly, and the cabinet doors finally hang straight. A small change made the whole kitchen feel fresh.",
    author: "Morgan L.",
    service: "Cabinet hardware",
    rating: 5,
    sample: true,
  },
  {
    quote: "The kitchen faucet stopped dripping, and everything under the sink was clean and dry when the job was done.",
    author: "Sam W.",
    service: "Faucet repair",
    rating: 5,
    sample: true,
  },
  {
    quote: "We asked for the front beds to be edged and mulched. The curved borders look beautiful, and every clipping was picked up.",
    author: "Casey M.",
    service: "Garden cleanup",
    rating: 5,
    sample: true,
  },
];
