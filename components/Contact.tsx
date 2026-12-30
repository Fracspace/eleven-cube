"use client";
import { useEffect, useRef, useState, type FormEvent } from "react";

const help = [
  "Web / App Development",
  "Custom Software Development",
  "AI Automations / Chatbots / Voice Agents",
  "Performance Marketing (Meta / Google Ads)",
  "Social Media Management",
  "Graphic Design & Video Editing",
  "Full-Stack Growth (IT + Marketing)",
];

const budgets = [
  "Under $1,000 / ₹75,000",
  "$1,000 to $3,000 / ₹75,000 to ₹2,50,000",
  "$3,000 to $5,000 / ₹2,50,000 to ₹4,00,000",
  "$5,000+ / ₹4,00,000+",
  "Not sure yet, let’s discuss",
];

export default function Contact() {
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  const doneRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (done) doneRef.current?.focus();
  }, [done]);

  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const f = e.currentTarget;
    const name = f.elements.namedItem("name") as HTMLInputElement;
    const email = f.elements.namedItem("email") as HTMLInputElement;
    let msg = "";
    let at: HTMLElement | null = null;
    if (!name.value.trim()) {
      msg = "Enter your full name.";
      at = name;
    } else if (!email.value || !email.validity.valid) {
      msg = "Enter a valid work email, like name@company.com.";
      at = email;
    } else if (!f.querySelector("input[type=checkbox]:checked")) {
      msg = "Choose at least one thing we can help with.";
      at = f.querySelector<HTMLInputElement>("#h1");
    }
    setErr(msg);
    if (msg) {
      at?.focus();
      return;
    }
    // TODO: send the inquiry to a backend (e.g. a route handler in app/api/inquiry/route.ts).
    f.reset();
    setDone(true);
  }

  return (
    <section className="sec con" id="contact">
      <div className="wrap">
        <div>
          <p className="tag">Get In Touch</p>
          <h2 className="grad">Let’s Build Something Remarkable Together</h2>
          <p className="lead soft">
            Tell us about your project, and our team will get back to you within 24 hours with a tailored game plan.
          </p>
          <dl>
            <div>
              <dt>Email</dt>
              <dd><a href="mailto:hello@eleven-cube.com">hello@eleven-cube.com</a></dd>
            </div>
            <div>
              <dt>Phone / WhatsApp</dt>
              <dd><a href="tel:+919063448273">+91 9063448273</a></dd>
            </div>
            <div>
              <dt>Location</dt>
              <dd>4th Floor, Dreamscape Hotel, MLA Colony, NBT Nagar, Road No. 12, Banjara Hills, Hyderabad, Telangana, 500034</dd>
            </div>
            <div>
              <dt>Working hours</dt>
              <dd>Monday to Saturday, 9:30 AM to 7:00 PM IST</dd>
            </div>
          </dl>
          <p className="note">
            Need a fast audit of your current website, ad account, or workflow? Drop a link in the form and we’ll review
            it before our call.
          </p>
        </div>

        {done ? (
          <div id="done" tabIndex={-1} ref={doneRef}>
            <h3>Thanks for reaching out to Eleven-Cube!</h3>
            <p>We’ve received your details and a strategist will contact you within 24 business hours.</p>
            <p>
              Want to skip the wait? <a href="mailto:hello@eleven-cube.com?subject=Book%20a%20call">Book a call directly here</a>.
            </p>
            <p className="todo">Design preview: this form is not connected yet, so nothing was sent.</p>
          </div>
        ) : (
          <form id="form" noValidate onSubmit={submit}>
            <label htmlFor="fn">
              Full Name
              <input id="fn" name="name" autoComplete="name" required />
            </label>
            <label htmlFor="em">
              Work Email
              <input id="em" name="email" type="email" autoComplete="email" required />
            </label>
            <label htmlFor="ph">
              Phone / WhatsApp Number <small>(optional)</small>
              <input id="ph" name="phone" type="tel" autoComplete="tel" />
            </label>
            <label htmlFor="co">
              Company Name / Website <small>(optional)</small>
              <input id="co" name="company" autoComplete="organization" />
            </label>
            <fieldset className="w">
              <legend>What can we help you with?</legend>
              <div className="chips">
                {help.map((h, i) => (
                  <label key={h}>
                    <input type="checkbox" id={`h${i + 1}`} name="help" value={h} />
                    <span>{h}</span>
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="w" htmlFor="bu">
              Estimated Project Budget <small>(optional)</small>
              <select id="bu" name="budget" defaultValue="">
                <option value="">Select a range</option>
                {budgets.map((b) => (
                  <option key={b}>{b}</option>
                ))}
              </select>
            </label>
            <label className="w" htmlFor="ms">
              Tell us about your project &amp; goals
              <textarea
                id="ms"
                name="message"
                placeholder="E.g., We want to automate our inbound leads with an AI voice agent and scale our Meta ads..."
              />
            </label>
            <p className="w" id="err" role="alert">{err}</p>
            <button className="btn go w" type="submit">Send Project Inquiry</button>
          </form>
        )}
      </div>
    </section>
  );
}
