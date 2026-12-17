import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "The content on nexoraagency.org is provided for general informational purposes only and does not constitute professional advice.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <LegalPage eyebrow="Legal" title="Disclaimer" updated="August 1, 2026">
      <p>
        The information provided by nexoraagency.org (&quot;we&quot;, &quot;us&quot;, or
        &quot;our&quot;) on this website is for general informational and entertainment purposes only.
      </p>

      <h2>No Professional Advice</h2>
      <p>
        Our content — including articles on travel, food, design, culture, and lifestyle — does not
        constitute professional advice. Always seek the guidance of a qualified professional before
        acting on any information found here.
      </p>

      <h2>Accuracy of Information</h2>
      <p>
        We make every effort to keep our content accurate and current, but we make no representations
        or warranties of any kind about the completeness, accuracy, or reliability of any information
        on the site. Any reliance you place on such information is strictly at your own risk.
      </p>

      <h2>External Links Disclaimer</h2>
      <p>
        This site may contain links to external websites. We do not warrant, endorse, or assume
        responsibility for the accuracy or reliability of any information offered by third-party
        websites linked through the site.
      </p>

      <h2>Advertising &amp; Affiliate Disclosure</h2>
      <p>
        This website is supported by advertising, including ads served by Google AdSense. We may also
        feature sponsored content or affiliate links, from which we may earn a commission at no
        additional cost to you.
      </p>

      <h2>Contact Us</h2>
      <p>
        If you have any questions about this Disclaimer, please contact us through our{" "}
        <Link href="/contact">Contact page</Link> or at{" "}
        <a href="mailto:Support.nexoraagency.official@gmail.com">Support.nexoraagency.official@gmail.com</a>.
      </p>
    </LegalPage>
  );
}
