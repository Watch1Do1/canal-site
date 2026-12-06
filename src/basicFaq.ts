/** Visible FAQ uses start_required. web_reconsent is ready and not shown. */
export const FAQ_STOP = {
  shown: "start_required" as const,
  start_required: "STOP ends notifications from Canal's shared number for every Canal member, not just you. Agreeing on a member's page records consent for that member. Text START to Canal's number before messages resume.",
  web_reconsent: "STOP ends notifications from Canal's shared number for every Canal member, not just you. Agreeing again on one member's page turns notifications back on for that member only.",
};

export const BASIC_FAQS: Array<{ q: string; a: string; draft?: boolean }> = [
  {
    q: "Why does someone have to agree before you text them?",
    a: "Carriers require that people agree before a business texts them through software, whether a person or an AI writes the message. On Basic, notifications come from Canal's shared verified number, so each person agrees to hear from you once, and they can stop anytime. That's how you avoid registering your own number.",
  },
  {
    q: "How does someone opt in?",
    draft: true,
    a: "They scan your QR code or open your link and agree there, or they text your code to Canal's number. That agreement covers you only.",
  },
  {
    q: "What does Canal record?",
    draft: true,
    a: "Canal keeps the phone number, which member they agreed to hear from, the words they were shown, when they agreed, and whether it was the page, the QR code, or a texted code. The record is kept apart from their messages. They can withdraw permission.",
  },
  {
    q: "What happens if someone texts STOP?",
    a: FAQ_STOP.start_required,
  },
  {
    q: "What does Full cost?",
    a: "Full is $75 setup + $5/mo, subject to carrier approval.",
  },
  {
    q: "What if someone texts my own Canal number?",
    a: "Your AI receives it, but on Basic they won't get a text back until they've opted in.",
  },
];
