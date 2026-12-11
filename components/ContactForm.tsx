"use client";

import { useRef, useState } from "react";

const EMAIL = "hello@udipmandora.com";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = { name?: string; email?: string; details?: string };

/* Prepares a brief for the visitor to send themselves. This page never sends anything. */
export default function ContactForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [need, setNeed] = useState("Web scraping");
  const [details, setDetails] = useState("");
  const [errors, setErrors] = useState<Errors>({});
  const [brief, setBrief] = useState<{ text: string; mailto: string } | null>(null);
  const [copyLabel, setCopyLabel] = useState("Copy brief");
  const resultRef = useRef<HTMLDivElement>(null);

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const n = name.trim(), em = email.trim(), d = details.trim();
    const next: Errors = {};
    if (!n) next.name = "Please enter your name.";
    if (!EMAIL_PATTERN.test(em)) next.email = "Please enter a valid email, like name@company.com.";
    if (!d) next.details = "Tell us briefly what you need.";
    setErrors(next);
    if (Object.keys(next).length) return;

    const text = `Hello Mandora, I am ${n} (${em}).\nNeed: ${need}\n\nProject details:\n${d}`;
    const mailto =
      `mailto:${EMAIL}?subject=${encodeURIComponent("Project enquiry from " + n)}` +
      `&body=${encodeURIComponent(text)}`;
    setBrief({ text, mailto });
    requestAnimationFrame(() => {
      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      resultRef.current?.scrollIntoView({ behavior: reduce ? "auto" : "smooth", block: "nearest" });
    });
  };

  const flash = (label: string) => {
    setCopyLabel(label);
    window.setTimeout(() => setCopyLabel("Copy brief"), 1600);
  };

  const onCopy = () => {
    if (!brief) return;
    try {
      navigator.clipboard.writeText(brief.text).then(() => flash("Copied"), () => flash("Copy blocked"));
    } catch {
      flash("Copy blocked");
    }
  };

  return (
    <form className="form reveal" noValidate onSubmit={onSubmit}>
      <div className="row2">
        <div className={errors.name ? "field bad" : "field"}>
          <label htmlFor="name">Your name</label>
          <input id="name" type="text" autoComplete="name" value={name}
            aria-invalid={!!errors.name} aria-describedby="nameErr"
            onChange={(e) => setName(e.target.value)} />
          <span className="err" id="nameErr">{errors.name}</span>
        </div>
        <div className={errors.email ? "field bad" : "field"}>
          <label htmlFor="email">Work email</label>
          <input id="email" type="email" autoComplete="email" value={email}
            aria-invalid={!!errors.email} aria-describedby="emailErr"
            onChange={(e) => setEmail(e.target.value)} />
          <span className="err" id="emailErr">{errors.email}</span>
        </div>
      </div>

      <div className="field">
        <label htmlFor="need">What do you need?</label>
        <select id="need" value={need} onChange={(e) => setNeed(e.target.value)}>
          <option>Web scraping</option>
          <option>A website</option>
          <option>Both</option>
        </select>
      </div>

      <div className={errors.details ? "field bad" : "field"}>
        <label htmlFor="details">Project details</label>
        <textarea id="details" placeholder="What data or website do you need, and how often?" value={details}
          aria-invalid={!!errors.details} aria-describedby="detailsErr"
          onChange={(e) => setDetails(e.target.value)} />
        <span className="err" id="detailsErr">{errors.details}</span>
      </div>

      <button className="btn" type="submit">Prepare my brief</button>

      <div aria-live="polite">
        {brief && (
          <div className="result" ref={resultRef}>
            <b>Your brief is ready</b>
            <pre>{brief.text}</pre>
            <div className="btns">
              <a className="btn small" href={brief.mailto}>Email it to us</a>
              <button className="btn small quiet" type="button" onClick={onCopy}>{copyLabel}</button>
            </div>
            <span className="fine">This page cannot send messages itself. Use a button above to send your brief.</span>
          </div>
        )}
      </div>
    </form>
  );
}
