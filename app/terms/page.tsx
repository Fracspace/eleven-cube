import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Terms of Service | Eleven-Cube",
  description: "The terms that apply to your use of the Eleven-Cube website.",
};

export default function Terms() {
  return (
    <LegalPage title="Terms of Service" updated="December 29, 2026">
      <p>
        These Terms of Service (“Terms”) govern your use of eleven-cube.com (the “Website”), operated by Eleven-Cube
        (“Eleven-Cube”, “we”, “us” or “our”). By using the Website you agree to these Terms. If you do not agree,
        please do not use the Website.
      </p>

      <h2>1. Use of the Website</h2>
      <p>You agree to use the Website only for lawful purposes. You must not:</p>
      <ul>
        <li>attempt to gain unauthorised access to the Website or its systems;</li>
        <li>interfere with or disrupt the Website’s operation;</li>
        <li>submit false, misleading or unlawful information through our forms.</li>
      </ul>

      <h2>2. Our services</h2>
      <p>
        The Website describes the IT, AI automation and digital marketing services we offer. Information on the Website
        is for general purposes only and is not an offer. Any project we take on is governed by a separate written
        proposal or agreement, which takes priority over these Terms where they differ.
      </p>

      <h2>3. Inquiries and proposals</h2>
      <p>
        Submitting an inquiry does not create a contract or oblige either party to work together. Proposals, quotes
        and timelines we send are valid for the period stated in them.
      </p>

      <h2>4. Intellectual property</h2>
      <p>
        All content on the Website, including text, graphics, illustrations, logos and code, belongs to Eleven-Cube or
        is used with permission, and is protected by intellectual property laws. You may not copy, reproduce or
        distribute it without our written consent. Client names and links are shown to describe our work and remain
        the property of their respective owners.
      </p>

      <h2>5. Third-party links</h2>
      <p>
        The Website contains links to third-party websites, including those of our clients. We do not control and are
        not responsible for their content, policies or availability.
      </p>

      <h2>6. Disclaimer</h2>
      <p>
        The Website is provided “as is” and “as available”. We make no warranties that it will be uninterrupted,
        error-free or free of harmful components. Results described in our case studies are specific to those
        clients and are not a guarantee of future results.
      </p>

      <h2>7. Limitation of liability</h2>
      <p>
        To the fullest extent permitted by law, Eleven-Cube is not liable for any indirect, incidental or
        consequential loss arising from your use of, or inability to use, the Website.
      </p>

      <h2>8. Privacy</h2>
      <p>
        Our <a href="/privacy">Privacy Policy</a> explains how we handle personal information you share with us.
      </p>

      <h2>9. Governing law</h2>
      <p>
        These Terms are governed by the laws of India. Any disputes will be subject to the jurisdiction of the courts
        of <span className="no">city to be added</span>, India.
      </p>

      <h2>10. Changes to these Terms</h2>
      <p>
        We may update these Terms from time to time. Continued use of the Website after changes are posted means you
        accept the updated Terms.
      </p>

      <h2>11. Contact us</h2>
      <p>
        Questions about these Terms? Email <a href="mailto:hello@eleven-cube.com">hello@eleven-cube.com</a>.
      </p>
    </LegalPage>
  );
}
