import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";
import { CONTACT_EMAIL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy",
  description:
    "What Vantage collects when you send a project brief, why, who handles it and how to have it deleted.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <LegalPage
      eyebrow="The small print"
      title="Privacy"
      intro="Vantage is a fictional studio: a portfolio project designed and built by Malith. The brief form on this site is real, though, so here is exactly what happens to what you send."
    >
      <h2>What we collect</h2>
      <p>
        Only what you type into the brief form: your <strong>name</strong>, your{" "}
        <strong>email address</strong>, the <strong>service</strong> you picked and your{" "}
        <strong>message</strong>. There are no accounts, no analytics, no advertising
        trackers and no cookies.
      </p>
      <p>
        Your browser remembers one thing on its own: that you&rsquo;ve already seen the
        studio intro animation this visit, so it doesn&rsquo;t replay. That flag lives in
        session storage, never leaves your device and is cleared when you close the tab.
      </p>

      <h2>Why we collect it</h2>
      <p>
        To read your brief and reply to it. That&rsquo;s all. Your details are never sold,
        shared for marketing or added to a mailing list.
      </p>

      <h2>Who handles it</h2>
      <ul>
        <li>
          Your brief is emailed to Malith using <a href="https://resend.com">Resend</a>, an
          email service based in the United States, under its own{" "}
          <a href="https://resend.com/legal/privacy-policy">privacy policy</a>. The site
          has no database, so nothing you send is stored on it.
        </li>
        <li>
          The site is hosted on <a href="https://vercel.com">Vercel</a>, which keeps
          standard server logs (such as IP addresses) for a short time for security.
        </li>
        <li>
          To stop spam, your IP address is held in memory for about a minute to limit
          how often the form can be sent. It isn&rsquo;t written anywhere.
        </li>
      </ul>

      <h2>How long we keep it</h2>
      <p>
        Briefs stay in the inbox for as long as the conversation is useful, and no longer
        than a year. Ask and they&rsquo;re deleted sooner.
      </p>

      <h2>Your choices</h2>
      <p>
        You can ask to see, correct or delete anything you&rsquo;ve sent by writing to{" "}
        <a href={`mailto:${CONTACT_EMAIL}?subject=Vantage%20brief%20data`}>{CONTACT_EMAIL}</a>
        . You&rsquo;ll get a reply within 30 days.
      </p>

      <h2>Changes</h2>
      <p>
        If this page changes in a way that matters, the date at the top changes too.
        What you&rsquo;ve already sent won&rsquo;t be used for anything new without asking.
      </p>
    </LegalPage>
  );
}
