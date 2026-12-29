"use client";
import { useState } from "react";
import Logo from "./Logo";

const links = [
  ["#top", "Home"],
  ["#services", "Services"],
  ["#work", "Work & Clients"],
  ["#about", "About"],
  ["#contact", "Contact"],
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);
  return (
    <header>
      <div className="wrap">
        <Logo />
        <nav id="nav" aria-label="Main" className={open ? "open" : undefined}>
          {links.map(([href, label]) => (
            <a key={href} href={href} onClick={close}>
              {label}
            </a>
          ))}
        </nav>
        <a className="btn go" href="#contact" onClick={close}>
          Book a&nbsp;<span className="long">Free Strategy&nbsp;</span>Call
        </a>
        <button className="btn" id="menu" aria-expanded={open} aria-controls="nav" onClick={() => setOpen(!open)}>
          {open ? "Close" : "Menu"}
        </button>
      </div>
    </header>
  );
}
