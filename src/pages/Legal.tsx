import { privacyHtml, termsHtml, tenDlcHtml } from "./legalContent";

const pages = { privacy: privacyHtml, terms: termsHtml, "10dlc": tenDlcHtml } as const;
export type LegalPage = keyof typeof pages;

export function PlaceholderSection() {
  return (
    <section aria-label="Placeholder pending Mark's final text">
      <h2>PLACEHOLDER pending Mark's final text</h2>
      <p>This section is waiting for Mark's final text. It is not legal language.</p>
    </section>
  );
}

export function LegalPageView({ page }: { page: LegalPage }) {
  const showPlaceholder = page === "terms";
  return (
    <main id="main" className="wrap legal">
      <article className="legal-body" dangerouslySetInnerHTML={{ __html: pages[page] }} />
      {showPlaceholder && <PlaceholderSection />}
      <p><a href="/">← Back to home</a></p>
    </main>
  );
}

export function AupPage() {
  return (
    <main id="main" className="wrap legal">
      <article className="legal-body">
        <h1>Acceptable use</h1>
        <PlaceholderSection />
      </article>
      <p><a href="/">← Back to home</a></p>
    </main>
  );
}
