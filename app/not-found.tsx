import Link from "next/link";

export default function NotFound() {
  return (
    <div className="wrap section">
      <h1>Page not found</h1>
      <Link className="btn primary" href="/">Return home</Link>
    </div>
  );
}
