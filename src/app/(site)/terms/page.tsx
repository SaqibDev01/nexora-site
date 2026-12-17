import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/site/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms and conditions for using nexoraagency.org, including intellectual property, disclaimers, and limitation of liability.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <LegalPage eyebrow="Legal" title="Terms of Service" updated="August 1, 2026">
      <p>
        Welcome to nexoraagency.org. By accessing or using this website, you agree to be bound by
        these Terms of Service. If you do not agree with any part of these terms, please do not use
        the site.
      </p>

      <h2>Use of the Website</h2>
      <p>
        You may use this website for lawful, personal, non-commercial purposes only. You agree not to
        misuse the site, interfere with its normal operation, or attempt to access it using a method
        other than the interface we provide.
      </p>

      <h2>Intellectual Property</h2>
      <p>
        All content on this site — including articles, text, graphics, logos, and layout — is the
        property of nexoraagency.org or its content providers and is protected by applicable
        copyright and intellectual-property laws. You may not reproduce, distribute, or republish our
        content without prior written permission. Photographs are used under license from providers
        such as Pexels.
      </p>

      <h2>Disclaimer of Warranties</h2>
      <p>
        This website and its content are provided &quot;as is&quot; and &quot;as available&quot;
        without warranties of any kind, either express or implied. We do not guarantee that the site
        will be error-free, secure, or uninterrupted.
      </p>

      <h2>Limitation of Liability</h2>
      <p>
        To the fullest extent permitted by law, nexoraagency.org shall not be liable for any direct,
        indirect, incidental, or consequential damages arising from your use of, or inability to use,
        this website.
      </p>

      <h2>External Links</h2>
      <p>
        Our website may contain links to third-party websites. We have no control over, and assume no
        responsibility for, the content, privacy policies, or practices of any third-party sites.
      </p>

      <h2>Advertising</h2>
      <p>
        This website displays advertising served by third parties, including Google AdSense. Any
        interactions with advertisers are solely between you and the advertiser.
      </p>

      <h2>Changes to These Terms</h2>
      <p>
        We reserve the right to modify these Terms at any time. Continued use of the site after
        changes are posted constitutes your acceptance of the revised Terms.
      </p>

      <h2>Contact Us</h2>
      <p>
        Questions about these Terms? Reach us via our <Link href="/contact">Contact page</Link> or at{" "}
        <a href="mailto:Support.nexoraagency.official@gmail.com">Support.nexoraagency.official@gmail.com</a>.
      </p>
    </LegalPage>
  );
}
