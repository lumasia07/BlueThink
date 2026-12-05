"use client";

import { FormEvent, useRef, useState } from "react";

const serviceOptions = [
  "Strategic Communications & PR",
  "Digital Communications",
  "Photography",
  "Film & Video Production",
  "Aerial Media",
  "Integrated Communications",
  "Not sure yet",
];
const timelineOptions = ["As soon as possible", "Within 1 month", "Within 3 months", "More than 3 months", "Exploring options"];

export default function InquiryForm() {
  const [status, setStatus] = useState("");
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const invalid = Array.from(form.querySelectorAll<HTMLInputElement>("[required]")).filter((f) => !f.checkValidity());
    form.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    if (invalid.length) {
      invalid.forEach((f) => f.closest("label")?.classList.add("is-invalid"));
      invalid[0].focus();
      setStatus("Please complete the highlighted fields.");
      return;
    }
    const d = new FormData(form);
    const text = [
      "BlueThink project inquiry",
      "",
      `Name: ${d.get("name")}`,
      `Organization: ${d.get("organization") || "—"}`,
      `Email: ${d.get("email")}`,
      `Telephone: ${d.get("phone") || "—"}`,
      `Service: ${d.get("service")}`,
      `Timeline: ${d.get("timeline") || "—"}`,
      "",
      "Project:",
      `${d.get("message")}`,
    ].join("\n");
    setSummary(text);
    setStatus("");
    setCopied(false);
    dialogRef.current?.showModal();
  };

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
    } catch {
      setCopied(false);
    }
  };

  return (
    <>
      <form className="inquiry-form glass reveal" noValidate onSubmit={onSubmit}>
        <div className="form-row">
          <label>
            Full name<input name="name" type="text" autoComplete="name" required />
          </label>
          <label>
            Organization<input name="organization" type="text" autoComplete="organization" />
          </label>
        </div>
        <div className="form-row">
          <label>
            Professional email<input name="email" type="email" autoComplete="email" required />
          </label>
          <label>
            Telephone<input name="phone" type="tel" autoComplete="tel" />
          </label>
        </div>
        <div className="form-row">
          <label>
            Service of interest
            <select name="service" required defaultValue="">
              <option value="">Select a service</option>
              {serviceOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label>
            Anticipated timeline
            <select name="timeline" defaultValue="">
              <option value="">Select a timeline</option>
              {timelineOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        </div>
        <label>
          Tell us about the project
          <textarea
            name="message"
            rows={4}
            required
            placeholder="Objectives, audience, location, expected deliverables and important dates"
          />
        </label>
        <div className="form-footer">
          <p className="form-status" role="status" aria-live="polite">
            {status}
          </p>
          <button className="btn btn-primary" type="submit">
            Prepare inquiry <span aria-hidden="true">↗</span>
          </button>
        </div>
      </form>

      <dialog className="inquiry-dialog glass" ref={dialogRef} aria-labelledby="dialog-title">
        <button className="dialog-close" type="button" aria-label="Close dialog" onClick={() => dialogRef.current?.close()}>
          ×
        </button>
        <p className="eyebrow">Inquiry prepared</p>
        <h2 id="dialog-title">Your brief is ready.</h2>
        <p>Nothing has been sent yet. Copy the summary below to share it with the BlueThink team.</p>
        <textarea value={summary} rows={11} readOnly aria-label="Prepared inquiry summary" />
        <button className="btn btn-primary" type="button" onClick={copy}>
          {copied ? "Copied ✓" : "Copy inquiry"}
        </button>
      </dialog>
    </>
  );
}
