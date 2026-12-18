"use client";

import { useRef, useState } from "react";
import { clearFieldError } from "../lib/forms";
import { ArrowUpRight, PenLine, Star, X } from "lucide-react";
import { brand, whatsapp } from "../lib/business";

function sendReview(event: React.FormEvent<HTMLFormElement>) {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.namedItem("reviewer");
  const review = form.elements.namedItem("review");
  if (!(name instanceof HTMLInputElement && review instanceof HTMLTextAreaElement)) return;
  name.setCustomValidity(name.value.trim() ? "" : "Enter your name.");
  review.setCustomValidity(review.value.trim() ? "" : "Write a few words about your experience.");
  if (!form.reportValidity()) return;

  const message = [
    "My review for " + brand,
    "Name: " + name.value.trim(),
    "Rating: " + new FormData(form).get("rating") + "/5",
    review.value.trim(),
  ].join("\n");
  window.location.assign(whatsapp + "?text=" + encodeURIComponent(message));
}

export default function ReviewForm() {
  const dialog = useRef<HTMLDialogElement>(null);
  const [rating, setRating] = useState(0);

  return (
    <>
      <button className="btn outline" type="button" aria-haspopup="dialog"
        onClick={() => dialog.current?.showModal()}>
        <PenLine size={18} /> Write a review
      </button>
      <dialog className="review-dialog" aria-labelledby="review-title" ref={dialog} data-lenis-prevent="">
        <button className="close-dialog" aria-label="Close review form" type="button"
          onClick={() => dialog.current?.close()}><X size={22} /></button>
        <h2 id="review-title">Write a review</h2>
        <form onSubmit={sendReview} onInput={clearFieldError}>
          <label>Your name
            <input name="reviewer" autoComplete="name" required maxLength={80} />
          </label>
          <fieldset>
            <legend>Your rating</legend>
            <div className="rating-choices">
              {[1, 2, 3, 4, 5].map(value => (
                <label key={value}>
                  <input className="sr-only" type="radio" name="rating" value={value}
                    required checked={rating === value} aria-label={value + (value === 1 ? " star" : " stars")}
                    onChange={() => setRating(value)} />
                  <Star size={30} fill={value <= rating ? "var(--orange)" : "none"} />
                </label>
              ))}
            </div>
          </fieldset>
          <label>Your review
            <textarea name="review" required rows={4} maxLength={1000}
              placeholder="What did we work on? How did it go?" />
          </label>
          <button className="btn primary" type="submit">Continue to WhatsApp <ArrowUpRight size={18} /></button>
          <small>Confirm in WhatsApp to send your review to us for approval.</small>
        </form>
      </dialog>
    </>
  );
}
