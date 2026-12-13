import * as React from "react";
import { Link } from "gatsby";
import "../styles/global.css";

export default function NotFoundPage() {
  return (
    <main className="wrap not-found">
      <section className="not-found-card" aria-labelledby="not-found-title">
        <p className="not-found-code" aria-hidden="true">404</p>
        <h1 id="not-found-title">Page not found</h1>
        <p className="sub">
          This page does not exist. Return to the wish-list lookup.
        </p>
        <Link className="not-found-link" to="/">
          Return home
        </Link>
      </section>
    </main>
  );
}

export const Head = () => (
  <>
    <title>Page Not Found</title>
    <meta name="robots" content="noindex, nofollow" />
    <meta name="theme-color" content="#059898" />
  </>
);
