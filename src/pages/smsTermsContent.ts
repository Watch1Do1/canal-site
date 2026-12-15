/**
 * Canal SMS Terms — one place to replace when Mark sends an update.
 *
 * Published wording is Mark's December 4, 2026 final text without the
 * verification-code clauses, effective December 4, 2026.
 */
export const SMS_TERMS_EFFECTIVE_DATE = "December 4, 2026";

/** Replaced Dec 15, 2026 with Mark's toll-free verification wording. The effective date stays
 * December 4, 2026 (Mark: don't re-date the SMS Terms until texting launches). */
const SMS_TERMS_LAUNCHING_SOON =
  "Canal notification texts start once carrier verification of Canal's toll-free number is complete. These terms apply to all Canal texts.";

export const smsTermsHtml = `
<h1>Canal SMS Terms</h1>
<p><strong>Effective date:</strong> December 4, 2026</p>
<p>${SMS_TERMS_LAUNCHING_SOON}</p>
<p>Canal is a product of Watch1Do1, LLC, a Wyoming limited liability company. These SMS Terms cover text messages sent by Canal. Canal sends texts in two ways:</p>
<ul>
<li><strong>Canal notification number (Basic members):</strong> one shared Canal toll-free number that sends notification-only texts on behalf of Canal members.</li>
<li><strong>A member's own Canal number (Full members):</strong> a phone number assigned to one member, which replies to people who text it.</li>
</ul>
<h2>1. Canal notification number (Basic, shared toll-free)</h2>
<p><strong>Program.</strong> Canal Notifications. When a Canal member replies to a message you sent them, Canal texts you a short notice, for example "Canal: You have a secure message from [member]," with a link to read it on Canal's secure site. Canal doesn't put the message itself in the text, and this number never sends marketing or promotional messages. Opening and reading a secure message never requires agreeing to texts.</p>
<p><strong>How you opt in.</strong> You opt in for one member at a time, on that member's Canal opt-in page (app.getcanal.app/opt-in/...). There you enter your mobile number and check an unchecked box agreeing to receive SMS notifications from Canal when that member replies to your message. Agreeing for one member doesn't opt you in for any other member. Agreeing is optional. It isn't required to use Canal, to message a member, or to buy anything.</p>
<p><strong>Message frequency.</strong> Message frequency varies. You get one text each time a member you opted in for replies to you, plus one-time confirmation texts (opt-in and opt-out confirmations).</p>
<p><strong>Replies.</strong> This number only sends notifications and doesn't take conversation replies. To answer a member, use their secure message link or their own Canal number.</p>
<p><strong>Stopping (STOP).</strong> Reply <strong>STOP</strong> (or STOPALL, UNSUBSCRIBE, CANCEL, END, QUIT) to the Canal notification number at any time. <strong>STOP stops all texts from this number for every Canal member,</strong> not just one. You'll get one confirmation text, and then no more texts from this number.</p>
<p><strong>Opting back in (START).</strong> After a STOP, two steps are needed before you get notifications again: (1) agree again on a member's opt-in page, and (2) reply <strong>START</strong> to the Canal notification number. When both are done, Canal confirms by text that you're opted back in to that member's messages. Texting START alone doesn't opt you in for any member you haven't agreed to.</p>
<p><strong>Help (HELP).</strong> Reply <strong>HELP</strong> (or INFO) to the Canal notification number for help, or email support@getcanal.app.</p>
<h2>2. A member's own Canal number (Full members)</h2>
<p><strong>How you opt in.</strong> You opt in by texting a member's Canal number first. That number sends only replies to messages you sent, and only within 7 days of your latest message. It doesn't send marketing or start conversations. Replies go out only if the member has turned on text replies and the number's carrier registration is approved.</p>
<p><strong>Message frequency.</strong> Message frequency varies with your conversation.</p>
<p><strong>STOP, START, HELP.</strong> Reply <strong>STOP</strong> to that member's number to stop all texts from that number. This doesn't affect other members' numbers or the Canal notification number. Reply <strong>START</strong> to that number to resubscribe, or <strong>HELP</strong> for help.</p>
<h2>3. For all Canal texts</h2>
<ul>
<li><strong>Msg &amp; data rates may apply.</strong> Message frequency varies.</li>
<li>Carriers are not liable for delayed or undelivered messages.</li>
<li>Canal keeps a record of your consent (date and time, the opt-in page, the member, the wording shown, and your IP address and browser/device information), plus your STOP, START, and HELP requests, so it can prove and honor your choices.</li>
<li><strong>We do not share mobile numbers or SMS opt-in or consent data with third parties or affiliates for marketing or promotional purposes. This data is never sold.</strong></li>
<li>See our <a href="https://www.getcanal.app/terms">Terms of Service</a> and <a href="https://www.getcanal.app/privacy">Privacy Policy</a>.</li>
<li><strong>Support:</strong> support@getcanal.app. Watch1Do1, LLC, 30 N Gould St Ste R, Sheridan, WY 82801.</li>
</ul>
`.trim();

export const smsTermsHtmlWithoutVerificationCode = smsTermsHtml;
