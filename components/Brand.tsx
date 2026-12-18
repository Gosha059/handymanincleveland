import Link from "next/link";
import { brand, facebook, telegram, whatsapp } from "../lib/business";

export function Brand() {
  const [name, ...location] = brand.split(" ");
  return (
    <Link href="/" className="brand">
      <svg viewBox="0 0 48 48" width="44" height="44" fill="none" aria-hidden="true">
        <path d="M3 20 24 3l21 17v23H3Z" fill="currentColor" />
        <path d="M14 20v23m20-23v23M14 29h20" stroke="#fffdf8" strokeWidth="6" />
        <path fill="#ffb247" d="M31 5h8v8l-8-6Z" />
        <circle cx="24" cy="29" r="3.6" fill="#ffb247" />
      </svg>
      <span>{name} <span className="brand-sub">{location.join(" ")}</span></span>
    </Link>
  );
}

export function SocialLinks() {
  return (
    <div className="socials" role="group" aria-label="Social links">
      <a href={telegram} aria-label="Telegram" title="Telegram">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M21.8 3.4c-.4-.3-1-.2-1.6 0L2.4 10.3c-1.2.5-1.2 1.2-.1 1.6l4.6 1.5 10.8-6.8c.5-.3.9-.1.5.3l-8.7 8-.4 4.4c.6 0 .9-.2 1.2-.5l2.3-2.2 4.7 3.5c.9.6 1.6.3 1.8-.9l3-14.4c.1-.6 0-1.1-.3-1.4Z" />
        </svg>
      </a>
      <a href={whatsapp} aria-label="WhatsApp" title="WhatsApp">
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path fillRule="evenodd" d="M12 2a10 10 0 0 0-8.7 15L2 22l5.1-1.3A10 10 0 1 0 12 2Zm0 18a8 8 0 0 1-4.3-1.2l-.4-.2-2.6.7.7-2.6-.3-.4A8 8 0 1 1 12 20Z" />
          <path d="M8.6 7.5c-.2-.4-.4-.4-.6-.4-.8 0-1.4.8-1.4 1.7 0 2.7 3.5 6.2 6.2 7.1 1.1.4 2.3.5 3.1-.4.3-.4.5-1 .4-1.3-.1-.2-1.7-1-2.2-1.1-.3-.2-.5 0-.7.2l-.6.7c-.1.2-.3.2-.5.1-1.5-.6-2.7-1.7-3.5-3.1-.1-.2-.1-.4.1-.5l.5-.6c.2-.2.2-.4.1-.6l-.9-1.8Z" />
        </svg>
      </a>
      {facebook && (
        <a href={facebook} aria-label="Facebook" title="Facebook">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.7 1.8-1.7h1.9V2.4a25 25 0 0 0-2.8-.2c-2.8 0-4.7 1.7-4.7 4.8v2.5H7V13h3.2v9H14Z" />
          </svg>
        </a>
      )}
    </div>
  );
}
