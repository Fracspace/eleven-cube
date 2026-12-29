import Logo from "./Logo";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <div>
            <Logo />
            <p className="soft">Full-stack IT, AI Automation, and Digital Marketing Agency.</p>
          </div>
          <div>
            <h3>Services</h3>
            <ul>
              <li>Web &amp; App Development</li>
              <li>AI Chatbots &amp; Voice Agents</li>
              <li>Custom Software</li>
              <li>Performance Marketing</li>
              <li>Video &amp; Design</li>
            </ul>
          </div>
          <div>
            <h3>Contact</h3>
            <ul>
              <li>eleven-cube.com</li>
              <li><a href="mailto:hello@eleven-cube.com">hello@eleven-cube.com</a></li>
              <li>LinkedIn</li>
              <li>Instagram</li>
              <li>X</li>
            </ul>
          </div>
        </div>
        <div className="end">
          <span>© 2026 Eleven-Cube. All rights reserved.</span>
          <span>Privacy Policy</span>
          <span>Terms of Service</span>
        </div>
      </div>
    </footer>
  );
}
