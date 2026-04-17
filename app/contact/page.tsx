"use client";

import { useState } from "react";
import type { Metadata } from "next";

const hours = [
  ["Monday", "Closed"],
  ["Tuesday", "11am – 9pm"],
  ["Wednesday", "11am – 9pm"],
  ["Thursday", "11am – 9pm"],
  ["Friday", "11am – 10pm"],
  ["Saturday", "11am – 10pm"],
  ["Sunday", "12pm – 8pm"],
];

export default function ContactPage() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSent(true);
  }

  return (
    <div style={{ paddingTop: 64 }}>
      {/* Header */}
      <section
        style={{
          background: "#0a0a0a",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          padding: "100px 24px 80px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: -200,
            left: -200,
            width: 700,
            height: 700,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(230,30,37,0.08) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <img
            src="/logo.png"
            alt="Mr. Smooth's BBQ"
            style={{
              height: 100,
              width: "auto",
              marginBottom: 32,
              filter: "drop-shadow(0 10px 20px rgba(0,0,0,0.4))",
            }}
          />
          <p
            className="gold-text"
            style={{
              fontSize: 12,
              letterSpacing: "0.25em",
              textTransform: "uppercase",
              marginBottom: 20,
              fontWeight: 700,
            }}
          >
            Come Find Us
          </p>
          <h1
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(52px, 10vw, 120px)",
              letterSpacing: "-0.01em",
              lineHeight: 0.9,
              marginBottom: 24,
            }}
          >
            PULL UP.
            <br />
            <span style={{ color: "#e61e25" }}>GET A PLATE.</span>
          </h1>
          <p style={{ fontSize: 17, color: "rgba(253,250,245,0.5)", maxWidth: 480, lineHeight: 1.65 }}>
            958 Cole Harbour Rd, Dartmouth, NS — Opening May 8th. We&apos;ll have a plate ready.
          </p>
        </div>
      </section>

      {/* Main content */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "80px 24px 120px" }}>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))",
            gap: 56,
          }}
        >
          {/* Left: Info */}
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {/* Address */}
            <div>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#8a847e",
                  marginBottom: 14,
                  fontWeight: 600,
                }}
              >
                Address
              </p>
              <div
                style={{
                  padding: "28px",
                  border: "1px solid rgba(255,255,255,0.06)",
                  background: "#121212",
                }}
              >
                <p style={{ fontSize: 18, fontWeight: 700, marginBottom: 6, color: "#fdfaf5" }}>
                  958 Cole Harbour Rd
                </p>
                <p style={{ fontSize: 14, color: "#8a847e", marginBottom: 20 }}>
                  Dartmouth, NS, Canada
                </p>
                <a
                  href="https://maps.google.com/?q=958+Cole+Harbour+Rd+Dartmouth+NS"
                  target="_blank"
                  rel="noopener noreferrer"
                  style={{
                    display: "inline-block",
                    fontSize: 13,
                    fontWeight: 700,
                    color: "#e61e25",
                    textDecoration: "none",
                    textTransform: "uppercase",
                    letterSpacing: "0.05em",
                  }}
                >
                  Get Directions →
                </a>
              </div>
            </div>

            {/* Contact */}
            <div>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#8a847e",
                  marginBottom: 14,
                  fontWeight: 600,
                }}
              >
                Contact
              </p>
              <div
                style={{
                  padding: "28px",
                  border: "1px solid rgba(255,255,255,0.06)",
                  background: "#121212",
                  display: "flex",
                  flexDirection: "column",
                  gap: 20,
                }}
              >
                <div>
                  <p style={{ fontSize: 11, color: "#8a847e", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Phone</p>
                  <a
                    href="tel:9024122111"
                    style={{ fontSize: 18, fontWeight: 700, color: "#fdfaf5", textDecoration: "none" }}
                  >
                    (902) 412-2111
                  </a>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "#8a847e", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Email</p>
                  <a
                    href="mailto:smoothsbbqinfo@gmail.com"
                    style={{ fontSize: 16, fontWeight: 600, color: "#fdfaf5", textDecoration: "none" }}
                  >
                    smoothsbbqinfo@gmail.com
                  </a>
                </div>
                <div>
                  <p style={{ fontSize: 11, color: "#8a847e", marginBottom: 6, textTransform: "uppercase", letterSpacing: "0.1em" }}>Instagram</p>
                  <a
                    href="https://instagram.com/smoothbbq902"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{ fontSize: 16, fontWeight: 600, color: "#fdfaf5", textDecoration: "none" }}
                  >
                    @smoothbbq902
                  </a>
                </div>
              </div>
            </div>

            {/* Hours */}
            <div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 14 }}>
                <p
                  style={{
                    fontSize: 11,
                    letterSpacing: "0.18em",
                    textTransform: "uppercase",
                    color: "#8a847e",
                    fontWeight: 600,
                  }}
                >
                  Hours
                </p>
                <span style={{ fontSize: 11, padding: "4px 10px", background: "rgba(230,30,37,0.15)", color: "#e61e25", fontWeight: 700, letterSpacing: "0.08em" }}>
                  OPENING MAY 8TH
                </span>
              </div>
              <div
                style={{
                  border: "1px solid rgba(255,255,255,0.06)",
                  background: "#121212",
                  overflow: "hidden",
                }}
              >
                {hours.map(([day, time], i) => (
                  <div
                    key={day}
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      padding: "14px 24px",
                      borderBottom:
                        i < hours.length - 1
                          ? "1px solid rgba(255,255,255,0.04)"
                          : "none",
                      background: time === "Closed" ? "rgba(255,255,255,0.01)" : "transparent",
                    }}
                  >
                    <span style={{ fontSize: 13, color: time === "Closed" ? "#8a847e" : "rgba(253,250,245,0.7)", fontWeight: 500 }}>
                      {day}
                    </span>
                    <span style={{ fontSize: 13, color: time === "Closed" ? "#8a847e" : "#fdfaf5", fontWeight: 700 }}>
                      {time}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right: Map + Form */}
          <div style={{ display: "flex", flexDirection: "column", gap: 40 }}>
            {/* Map */}
            <div
              style={{
                overflow: "hidden",
                border: "1px solid rgba(255,255,255,0.06)",
                height: 300,
                background: "#121212",
              }}
            >
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2838.5!2d-63.5!3d44.7!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4b5a240e0f0c7f35%3A0x0!2s958+Cole+Harbour+Rd%2C+Dartmouth%2C+NS!5e0!3m2!1sen!2sca!4v1234567890"
                width="100%"
                height="100%"
                style={{ border: 0, filter: "invert(90%) hue-rotate(180deg) saturate(0.6)" }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="Mr. Smooth's BBQ Location - 958 Cole Harbour Rd Dartmouth NS"
              />
            </div>

            {/* Contact form */}
            <div>
              <p
                style={{
                  fontSize: 11,
                  letterSpacing: "0.18em",
                  textTransform: "uppercase",
                  color: "#8a847e",
                  marginBottom: 14,
                  fontWeight: 600,
                }}
              >
                Send a Message
              </p>

              {sent ? (
                <div
                  style={{
                    padding: "40px 32px",
                    border: "1px solid rgba(230,30,37,0.2)",
                    background: "rgba(230,30,37,0.06)",
                    textAlign: "center",
                  }}
                >
                  <div style={{ fontSize: 14, color: "#e61e25", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 12 }}>
                    🔥 Message Received
                  </div>
                  <p style={{ fontSize: 15, color: "#8a847e" }}>
                    We&apos;ll get back to you soon. Pull up on May 8th.
                  </p>
                </div>
              ) : (
                <form
                  onSubmit={handleSubmit}
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 20,
                    padding: "32px",
                    border: "1px solid rgba(255,255,255,0.06)",
                    background: "#121212",
                  }}
                >
                  {[
                    { label: "Name", key: "name", type: "text", placeholder: "Your name" },
                    { label: "Email", key: "email", type: "email", placeholder: "your@email.com" },
                  ].map(({ label, key, type, placeholder }) => (
                    <div key={key}>
                      <label
                        style={{
                          display: "block",
                          fontSize: 11,
                          color: "#8a847e",
                          marginBottom: 10,
                          letterSpacing: "0.12em",
                          textTransform: "uppercase",
                          fontWeight: 600,
                        }}
                      >
                        {label}
                      </label>
                      <input
                        type={type}
                        required
                        placeholder={placeholder}
                        value={form[key as keyof typeof form]}
                        onChange={(e) => setForm({ ...form, [key]: e.target.value })}
                        style={{
                          width: "100%",
                          padding: "14px 18px",
                          border: "1px solid rgba(255,255,255,0.08)",
                          background: "#0a0a0a",
                          color: "#fdfaf5",
                          fontSize: 14,
                          outline: "none",
                        }}
                      />
                    </div>
                  ))}
                  <div>
                    <label
                      style={{
                        display: "block",
                        fontSize: 11,
                        color: "#8a847e",
                        marginBottom: 10,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                        fontWeight: 600,
                      }}
                    >
                      Message
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="What's on your mind?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      style={{
                        width: "100%",
                        padding: "14px 18px",
                        border: "1px solid rgba(255,255,255,0.08)",
                        background: "#0a0a0a",
                        color: "#fdfaf5",
                        fontSize: 14,
                        outline: "none",
                        resize: "vertical",
                      }}
                    />
                  </div>
                  <button
                    type="submit"
                    style={{
                      padding: "16px",
                      background: "#e61e25",
                      color: "#fff",
                      fontWeight: 700,
                      fontSize: 14,
                      border: "none",
                      cursor: "pointer",
                      letterSpacing: "0.05em",
                      textTransform: "uppercase",
                    }}
                  >
                    Send It
                  </button>
                </form>
              )}
            </div>

            {/* Hiring block */}
            <div
              style={{
                padding: "28px",
                border: "1px solid rgba(230,30,37,0.25)",
                background: "rgba(230,30,37,0.05)",
              }}
            >
              <p style={{ fontSize: 13, fontWeight: 700, color: "#e61e25", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>
                We&apos;re Hiring Servers
              </p>
              <p style={{ fontSize: 14, color: "#8a847e", lineHeight: 1.65, marginBottom: 16 }}>
                Opening May 8th — send your resume to join the crew.
              </p>
              <a
                href="mailto:mrsmoothinfo@gmail.com"
                style={{ fontSize: 14, fontWeight: 700, color: "#fdfaf5", textDecoration: "none" }}
              >
                mrsmoothinfo@gmail.com →
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
