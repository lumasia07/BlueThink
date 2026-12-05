"use client";

import { FormEvent, useRef, useState } from "react";
import { pillBtn } from "./ui";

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

const field =
  "w-full rounded-2xl border border-transparent bg-panel px-4 py-3 text-[15px] text-ink outline-none transition placeholder:text-muted/70 focus:border-accent focus:ring-4 focus:ring-accent/15";
const labelCls =
  "flex flex-col gap-2 text-xs text-muted [&.is-invalid]:text-red-500 [&.is-invalid>*]:border-red-500";

export default function InquiryForm() {
  const [status, setStatus] = useState("");
  const [summary, setSummary] = useState("");
  const [copied, setCopied] = useState(false);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    form.querySelectorAll(".is-invalid").forEach((el) => el.classList.remove("is-invalid"));
    const invalid = Array.from(form.querySelectorAll<HTMLInputElement>("[required]")).filter((f) => !f.checkValidity());
    if (invalid.length) {
      invalid.forEach((f) => f.closest("label")?.classList.add("is-invalid"));
      invalid[0].focus();
      setStatus("Please complete the highlighted fields.");
      return;
    }
    const d = new FormData(form);
    setSummary(
      [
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
      ].join("\n")
    );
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
      <form noValidate onSubmit={onSubmit} className="reveal flex flex-col gap-4 rounded-3xl bg-card p-5 sm:p-7">
        <div className="grid gap-4 sm:grid-cols-2">
          <label className={labelCls}>
            Full name
            <input className={field} name="name" type="text" autoComplete="name" required />
          </label>
          <label className={labelCls}>
            Organization
            <input className={field} name="organization" type="text" autoComplete="organization" />
          </label>
          <label className={labelCls}>
            Professional email
            <input className={field} name="email" type="email" autoComplete="email" required />
          </label>
          <label className={labelCls}>
            Telephone
            <input className={field} name="phone" type="tel" autoComplete="tel" />
          </label>
          <label className={labelCls}>
            Service of interest
            <select className={field} name="service" required defaultValue="">
              <option value="">Select a service</option>
              {serviceOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
          <label className={labelCls}>
            Anticipated timeline
            <select className={field} name="timeline" defaultValue="">
              <option value="">Select a timeline</option>
              {timelineOptions.map((o) => (
                <option key={o}>{o}</option>
              ))}
            </select>
          </label>
        </div>
        <label className={labelCls}>
          Tell us about the project
          <textarea
            className={`${field} resize-y`}
            name="message"
            rows={4}
            required
            placeholder="Objectives, audience, location, expected deliverables and important dates"
          />
        </label>
        <div className="mt-1 flex flex-wrap items-center justify-between gap-3">
          <p className="text-sm text-red-500" role="status" aria-live="polite">
            {status}
          </p>
          <button className={pillBtn} type="submit">
            Prepare inquiry <span aria-hidden="true">↗</span>
          </button>
        </div>
      </form>

      <dialog
        ref={dialogRef}
        aria-labelledby="dialog-title"
        className="m-auto w-[min(560px,92vw)] rounded-[28px] bg-panel p-8 text-ink shadow-2xl"
      >
        <button
          type="button"
          aria-label="Close dialog"
          onClick={() => dialogRef.current?.close()}
          className="absolute right-4 top-4 grid size-9 place-items-center rounded-full bg-card text-xl"
        >
          ×
        </button>
        <p className="mb-3 text-[13px] text-muted">Inquiry prepared</p>
        <h2 id="dialog-title" className="mb-3 text-3xl tracking-tight">
          Your brief is ready.
        </h2>
        <p className="mb-4 text-sm text-muted">Nothing has been sent yet. Copy the summary below to share it with the BlueThink team.</p>
        <textarea value={summary} rows={10} readOnly aria-label="Prepared inquiry summary" className={`${field} mb-5 bg-card text-sm`} />
        <button className={pillBtn} type="button" onClick={copy}>
          {copied ? "Copied ✓" : "Copy inquiry"}
        </button>
      </dialog>
    </>
  );
}
