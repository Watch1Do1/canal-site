import { smsTermsHtml } from "./smsTermsContent";

/** Renders the SMS Terms from smsTermsContent.ts, the one file to edit when the text changes. */
export function SmsTermsPage() {
  return (
    <main id="main" className="wrap legal">
      <article className="legal-body" dangerouslySetInnerHTML={{ __html: smsTermsHtml }} />
      <p><a href="/">← Back to home</a></p>
    </main>
  );
}
