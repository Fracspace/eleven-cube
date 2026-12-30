import type { Metadata } from "next";
import LegalPage from "@/components/LegalPage";

export const metadata: Metadata = {
  title: "Privacy Policy | Eleven-Cube",
  description: "How Eleven-Cube collects, uses and protects your personal information.",
};

export default function Privacy() {
  return (
    <LegalPage title="Privacy Policy" updated="December 29, 2026">
      <p>
        This Privacy Policy explains how Eleven-Cube (“Eleven-Cube”, “we”, “us” or “our”) collects, uses and protects
        personal information when you visit eleven-cube.com (the “Website”) or contact us about our services.
      </p>

      <h2>1. Information we collect</h2>
      <p>We collect only what we need to respond to you and to run the Website:</p>
      <ul>
        <li>
          <strong>Information you give us</strong>: when you submit our project inquiry form or email us, we receive your
          name, work email, and, if you choose to provide them, your phone or WhatsApp number, company name or website,
          the services you are interested in, your estimated budget and details about your project.
        </li>
        <li>
          <strong>Technical information</strong>: like most websites, our hosting provider may automatically log basic
          data such as your IP address, browser type, device type, pages visited and the date and time of your visit.
        </li>
      </ul>

      <h2>2. How we use your information</h2>
      <ul>
        <li>To respond to your inquiry and prepare a proposal or strategy call.</li>
        <li>To provide, manage and improve the services you engage us for.</li>
        <li>To keep the Website secure and working properly.</li>
        <li>To comply with legal obligations.</li>
      </ul>
      <p>We do not sell or rent your personal information to anyone.</p>

      <h2>3. Sharing your information</h2>
      <p>
        We share personal information only with service providers who help us operate our business (for example
        website hosting, email and CRM tools), and only as needed for them to perform those services. We may also
        disclose information if required by law or to protect our rights.
      </p>

      <h2>4. Cookies</h2>
      <p>
        The Website uses only the cookies and similar technologies needed for it to function. If we add analytics or
        advertising tools in the future, we will update this policy to describe them.
      </p>

      <h2>5. Data retention</h2>
      <p>
        We keep inquiry details for as long as needed to respond to you and, if you become a client, for the duration
        of our engagement and any period required by law. You can ask us to delete your information at any time.
      </p>

      <h2>6. Security</h2>
      <p>
        We use reasonable technical and organisational measures to protect your information. No method of
        transmission or storage is completely secure, so we cannot guarantee absolute security.
      </p>

      <h2>7. Your rights</h2>
      <p>
        You may request access to, correction of, or deletion of the personal information we hold about you, and you
        may withdraw your consent to us contacting you. To make a request, email us at the address below.
      </p>

      <h2>8. Third-party websites</h2>
      <p>
        Our Website links to other websites, including those of our clients. We are not responsible for the privacy
        practices of those websites.
      </p>

      <h2>9. Changes to this policy</h2>
      <p>
        We may update this Privacy Policy from time to time. The “Last updated” date above shows when it was last
        revised.
      </p>

      <h2>10. Contact us</h2>
      <p>
        Questions about this policy? Email <a href="mailto:hello@eleven-cube.com">hello@eleven-cube.com</a>.
      </p>
      <p>
        Postal address: 4th Floor, Dreamscape Hotel, MLA Colony, NBT Nagar, Road No. 12, Banjara Hills, Hyderabad, Telangana, 500034
      </p>
    </LegalPage>
  );
}
