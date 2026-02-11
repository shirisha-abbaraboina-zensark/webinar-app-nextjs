"use client";

import { useState } from "react";

export default function OnDemandModal({ webinar }: any) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [errors, setErrors] = useState<{ name?: string; email?: string }>({});
  const [submitting, setSubmitting] = useState(false);

  function validate() {
    const e: any = {};
    if (!name.trim()) e.name = "Name is required";
    if (!email.trim()) e.email = "Email is required";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) e.email = "Enter a valid email";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  async function handleSubmit(e: any) {
    e.preventDefault();
    if (!validate()) return;
    setSubmitting(true);

    // Simulate API call or recording the registration; replace with real endpoint if needed
    try {
      // store locally as a quick demo
      const stored = JSON.parse(localStorage.getItem("watched_webinars") || "[]");
      stored.push({ title: webinar.title, name, email, at: new Date().toISOString() });
      localStorage.setItem("watched_webinars", JSON.stringify(stored));

      // open the resource
      window.open(webinar.link, "_blank");
      setOpen(false);
    } catch (err) {
      console.error(err);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <>
      <button type="button" className="watch-btn" onClick={() => setOpen(true)}>
        Watch Now
      </button>

      {open && (
        <div className="ondemand-modal-overlay" role="dialog" aria-modal="true">
          <div className="ondemand-modal">
            <h2>Fill In The Form To Watch On-demand Webinar</h2>

            <form onSubmit={handleSubmit}>
              <div className="ondemand-field">
                <label htmlFor="od-name">Name</label>
                <input
                  id="od-name"
                  className="ondemand-input"
                  value={name}
                  onChange={(ev) => setName(ev.target.value)}
                />
                {errors.name && <div className="ondemand-error">{errors.name}</div>}
              </div>

              <div className="ondemand-field">
                <label htmlFor="od-email">Email</label>
                <input
                  id="od-email"
                  className="ondemand-input"
                  value={email}
                  onChange={(ev) => setEmail(ev.target.value)}
                />
                {errors.email && <div className="ondemand-error">{errors.email}</div>}
              </div>

              <div className="ondemand-actions">
                <button type="button" className="btn secondary" onClick={() => setOpen(false)} disabled={submitting}>
                  Cancel
                </button>
                <button type="submit" className="btn primary" disabled={submitting}>
                  {submitting ? "Submitting..." : "Submit"}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
