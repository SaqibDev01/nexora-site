import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How nexoraagency.org collects, uses, and protects your information, including cookies and third-party advertising such as Google AdSense.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalPage eyebrow="Legal" title="Privacy Policy" updated="August 1, 2026">
      <p>
        This Privacy Policy explains how nexoraagency.org (&quot;we&quot;, &quot;us&quot;, or
        &quot;our&quot;) collects, uses, and protects information when you visit our website. By
        using this site, you agree to the practices described below.
      </p>

      <h2>Information We Collect</h2>
      <p>We collect two kinds of information:</p>
      <ul>
        <li>
          <strong>Information you provide:</strong> when you contact us or subscribe to our
          newsletter, we may collect your name and email address.
        </li>
        <li>
          <strong>Information collected automatically:</strong> like most websites, our servers and
          third-party providers automatically record log data such as your IP address, browser type,
          referring pages, and the dates and times of your visits.
        </li>
      </ul>

      <h2>Cookies</h2>
      <p>
        Cookies are small text files stored on your device. We and our partners use cookies to
        understand how visitors use the site, remember your preferences, and deliver relevant
        advertising. You can disable cookies in your browser settings, though some parts of the site
        may not function as intended.
      </p>

      <h2>Advertising &amp; Google AdSense</h2>
      <p>
        We use third-party advertising companies, including Google AdSense, to serve ads when you
        visit our website. These companies may use information about your visits to this and other
        websites to provide advertisements about goods and services of interest to you.
      </p>
      <ul>
        <li>Google, as a third-party vendor, uses cookies to serve ads on our site.</li>
        <li>
          Google&apos;s use of advertising cookies enables it and its partners to serve ads to you
          based on your visit to our site and/or other sites on the Internet.
        </li>
        <li>
          You may opt out of personalized advertising by visiting{" "}
          <a href="https://www.google.com/settings/ads" target="_blank" rel="noopener noreferrer">
            Google Ads Settings
          </a>
          , or opt out of third-party vendor cookies at{" "}
          <a href="https://www.aboutads.info/choices" target="_blank" rel="noopener noreferrer">
            www.aboutads.info
          </a>
          .
        </li>
      </ul>
      <p>
        For more information about how Google uses data, see{" "}
        <a
          href="https://policies.google.com/technologies/partner-sites"
          target="_blank"
          rel="noopener noreferrer"
        >
          How Google uses information from sites that use its services
        </a>
        .
      </p>

      <h2>Third-Party Links</h2>
      <p>
        Our site may contain links to other websites. We are not responsible for the privacy
        practices or content of those third-party sites and encourage you to review their privacy
        policies.
      </p>

      <h2>Children&apos;s Privacy</h2>
      <p>
        Our website is not directed to children under the age of 13, and we do not knowingly collect
        personal information from children.
      </p>

      <h2>Your Rights</h2>
      <p>
        You may request access to, correction of, or deletion of any personal information you have
        provided to us by contacting us using the details below.
      </p>

      <h2>Changes to This Policy</h2>
      <p>
        We may update this Privacy Policy from time to time. Any changes will be posted on this page
        with a revised &quot;last updated&quot; date.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please reach us through our{" "}
        <Link href="/contact">Contact page</Link> or email{" "}
        <a href="mailto:Support.nexoraagency.official@gmail.com">Support.nexoraagency.official@gmail.com</a>.
      </p>
    </LegalPage>
  );
}
