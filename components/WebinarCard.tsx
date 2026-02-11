"use client";
import React, { useState, useRef } from "react";
import "../styles/page.css";

export default function WebinarCard({ webinar }: any) {
  const isOnDemand = (webinar.ctaLabel || "").toLowerCase().startsWith("watch");

  // Form state for modal
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  //const [submitting, setSubmitting] = useState(false);
  const submitRef = useRef<HTMLButtonElement | null>(null);

  const openForm = () => setShowForm(true);
  const closeForm = () => setShowForm(false);

  const handleSubmit = (e: any) => {
    e.preventDefault();

    if (!name.trim()) {
      alert("Please enter your name");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email");
      return;
    }

    // open webinar link in new tab
    window.open(webinar.link, "_blank");

    // close modal and reset form
    setShowForm(false);
    setName("");
    setEmail("");
    setMessage("");
  };

  // Accessibility & focus management for modal dialog
  const nameInputRef = useRef<HTMLInputElement | null>(null);
  const modalRef = useRef<HTMLDivElement | null>(null);
  const prevActiveElementRef = useRef<Element | null>(null);
  const modalTitleIdRef = useRef(
    `modal-title-${Math.random().toString(36).slice(2, 9)}`,
  );

  React.useEffect(() => {
    if (!showForm) return;

    prevActiveElementRef.current = document.activeElement;
    document.body.style.overflow = "hidden";

    // focus the first input when modal opens
    setTimeout(() => nameInputRef.current?.focus(), 0);

    function onKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        e.preventDefault();
        closeForm();
        return;
      }

      if (e.key !== "Tab") return;

      const modal = modalRef.current;
      if (!modal) return;

      const focusable = modal.querySelectorAll<HTMLElement>(
        "a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex='-1'])",
      );

      const focusableArr = Array.prototype.slice.call(
        focusable,
      ) as HTMLElement[];
      if (!focusableArr.length) {
        e.preventDefault();
        return;
      }

      const idx = focusableArr.indexOf(document.activeElement as HTMLElement);

      if (e.shiftKey) {
        const next =
          idx <= 0
            ? focusableArr[focusableArr.length - 1]
            : focusableArr[idx - 1];
        e.preventDefault();
        next.focus();
      } else {
        const next =
          idx === -1 || idx === focusableArr.length - 1
            ? focusableArr[0]
            : focusableArr[idx + 1];
        e.preventDefault();
        next.focus();
      }
    }

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
      try {
        (prevActiveElementRef.current as HTMLElement | null)?.focus?.();
      } catch (e) {}
    };
  }, [showForm]);

  if (isOnDemand) {
    return (
      <div
        className="ondemand-card"
        style={{ background: "#fff", borderRadius: "8px", overflow: "hidden" }}
      >
        <div style={{ position: "relative" }}>
          <img
            src={webinar.image}
            alt="Webinar"
            style={{ width: "100%", height: "250px", objectFit: "cover" }}
          />

          {/* Recorded badge */}
          {/* <div
            className="recorded-badge"
            style={{ position: "absolute", left: "12px", top: "12px" }}
          >
            {webinar.duration ? `Recorded • ${webinar.duration}` : "Recorded"}
          </div> */}

          {/* Play overlay */}
          <div className="play-overlay" aria-hidden>
            <div className="play-triangle" />
          </div>
        </div>

        <div style={{ padding: "22px", textAlign: "center" }}>
          <h3
            style={{
              marginBottom: "10px",
              fontSize: "1.08rem",
              lineHeight: 1.25,
            }}
          >
            {webinar.title}
          </h3>

          <p style={{ margin: "6px 0", color: "#555" }}>
            <strong>{webinar.speaker}</strong>
            <br />
            <span style={{ color: "#777", fontSize: "0.95rem" }}>
              {webinar.role}
            </span>
          </p>

          <p style={{ margin: "6px 0", color: "#666" }}>
            {webinar.date}
            {webinar.time ? ` • ${webinar.time}` : ""}
          </p>

          <button type="button" onClick={openForm} className="watch-btn">
            Watch Now
          </button>

          {/* Modal form */}
          {showForm && (
            <div
              className="modal-overlay"
              role="dialog"
              aria-modal="true"
              aria-labelledby={modalTitleIdRef.current}
              onClick={(e: any) => {
                if (e.target === e.currentTarget) closeForm();
              }}
            >
              <div className="modal" ref={modalRef}>
                <button
                  type="button"
                  className="modal-close"
                  onClick={closeForm}
                  aria-label="Close dialog"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    aria-hidden
                    focusable="false"
                  >
                    <path
                      d="M18 6L6 18"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                    <path
                      d="M6 6L18 18"
                      stroke="currentColor"
                      stroke-width="2"
                      stroke-linecap="round"
                      stroke-linejoin="round"
                    ></path>
                  </svg>
                </button>
                <h2 id={modalTitleIdRef.current}>
                  Fill In The Form To Watch On-demand Webinar
                </h2>

                <form onSubmit={handleSubmit}>
                  <label>
                    Name
                    <input
                      ref={nameInputRef}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      required
                    />
                  </label>

                  <label>
                    Email
                    <input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      type="email"
                      required
                    />
                  </label>

                  <label>
                    Message
                    <textarea
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                    />
                  </label>

                  <div className="modal-actions">
                    {/* <button
                      ref={submitRef}
                      type="submit"
                      className="submit-btn"
                      disabled={submitting}
                    >
                      {submitting ? "Submitting..." : "Submit"}
                    </button> */}
                    <button type="submit" className="submit-btn">
                      Submit
                    </button>
                    <button
                      type="button"
                      className="cancel-btn"
                      onClick={closeForm}
                    >
                      Cancel
                    </button>
                  </div>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        display: "flex",
        gap: "24px",
        background: "#fff",
        padding: "24px",
        borderRadius: "8px",
        maxWidth: "900px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
      }}
    >
      {/* Speaker image */}
      <img
        src={webinar.image}
        alt="Speaker"
        style={{
          width: "140px",
          height: "140px",
          borderRadius: "8px",
          objectFit: "cover",
        }}
      />

      {/* Content */}
      <div style={{ flex: 1 }}>
        <h3 style={{ marginBottom: "8px" }}>{webinar.title}</h3>

        <p style={{ margin: "6px 0", color: "#555" }}>
          <strong>{webinar.speaker}</strong> — {webinar.role}
        </p>

        <p style={{ margin: "6px 0", color: "#666" }}>
          {webinar.date}
          {webinar.time ? ` • ${webinar.time}` : ""}
        </p>

        <a
          href={webinar.link}
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            marginTop: "14px",
            padding: "10px 20px",
            background: webinar.ctaLabel === "Watch" ? "#1B9A59" : "#2564CF",
            color: "#fff",
            borderRadius: "4px",
            textDecoration: "none",
            fontWeight: 500,
          }}
        >
          {webinar.ctaLabel === "Watch"
            ? "Watch Now"
            : webinar.ctaLabel || "Sign Up"}
        </a>
      </div>
    </div>
  );
}
