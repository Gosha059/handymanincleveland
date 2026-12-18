"use client";

import { useEffect, useState } from "react";
import { Star } from "lucide-react";
import { reviews } from "../lib/business";
import ReviewForm from "./ReviewForm";

export default function Reviews() {
  const [current, setCurrent] = useState(0);
  useEffect(() => {
    if (reviews.length < 2) return;
    const timer = setInterval(() => {
      if (!document.hidden && !document.querySelector(".review-dialog[open]")) {
        setCurrent(index => (index + 1) % reviews.length);
      }
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="reviews wrap section" id="reviews">
      <h2>Customer reviews</h2>
      {reviews.length ? (
        <div className="review-slides" aria-live="off">
          {reviews.map(({ quote, author, service, sample, rating }, index) => (
            <figure key={quote} aria-hidden={current !== index}>
              {sample && <span className="sample-label">Sample review</span>}
              {rating && (
                <div className="stars" role="img" aria-label={rating + " out of 5 stars"}>
                  {Array.from({ length: rating }, (_, i) => <Star key={i} size={20} fill="currentColor" />)}
                </div>
              )}
              <blockquote>“{quote}”</blockquote>
              <figcaption>{author}{service && <span> · {service}</span>}</figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <p>Have we worked on your home? We’d love to hear how it went.</p>
      )}
      <ReviewForm />
    </section>
  );
}
