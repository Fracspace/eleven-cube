import SvgDefs from "./SvgDefs";
import Logo from "./Logo";
import Footer from "./Footer";

/** Shared shell for simple text pages (privacy policy, terms). */
export default function LegalPage({ title, updated, children }: { title: string; updated: string; children: React.ReactNode }) {
  return (
    <>
      <SvgDefs />
      <header>
        <div className="wrap">
          <Logo href="/" />
          <a className="btn" href="/">← Back to home</a>
        </div>
      </header>
      <main className="sec legal">
        <article className="wrap">
          <p className="tag">Legal</p>
          <h1 className="grad">{title}</h1>
          <p className="soft upd">Last updated: {updated}</p>
          {children}
        </article>
      </main>
      <Footer home="/" />
    </>
  );
}
