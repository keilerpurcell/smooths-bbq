"use client";

import Link from "next/link";

export default function Footer() {
  return (
    <footer
      style={{
        borderTop: "1px solid rgba(255,255,255,0.05)",
        background: "#0a0a0a",
        padding: "64px 24px 0",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Subtle blue check texture (signature) */}
      <div className="blue-check-bg" />

      <div
        style={{
          maxWidth: 1100,
          margin: "0 auto",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: 48,
          position: "relative",
        }}
      >
        {/* Brand */}
        <div style={{ gridColumn: "span 1" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              marginBottom: 16,
            }}
          >
            <img
              src="/logo.png"
              alt="Mr. Smooth's BBQ"
              style={{
                height: 60,
                width: "auto",
                filter: "drop-shadow(0 4px 8px rgba(0,0,0,0.4))",
              }}
            />
            <div
              style={{
                fontFamily: "var(--font-bebas)",
                fontSize: 28,
                letterSpacing: "0.02em",
                lineHeight: 0.95,
              }}
            >
              <span style={{ color: "#e61e25" }}>MR. SMOOTH&apos;S</span>
              <br />
              <span style={{ color: "#fdfaf5" }}>BBQ & SMOKEHOUSE</span>
            </div>
          </div>
          <p style={{ fontSize: 13, color: "#8a847e", maxWidth: 260, lineHeight: 1.65, marginBottom: 24 }}>
            Authentic Wood-Fired Southern Style BBQ. Est. 2023.
          </p>
          <p
            style={{
              display: "inline-block",
              fontSize: 11,
              color: "#e61e25",
              fontWeight: 800,
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              padding: "6px 12px",
              border: "1px solid rgba(230,30,37,0.3)",
              background: "rgba(230,30,37,0.08)",
            }}
          >
            Opening May 8th
          </p>
        </div>

        {/* Pages */}
        <div>
          <p
            style={{
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#8a847e",
              marginBottom: 20,
              fontWeight: 700,
            }}
          >
            Navigate
          </p>
          {[
            { href: "/", label: "Home" },
            { href: "/menu", label: "The Menu" },
            { href: "/about", label: "Our Story" },
            { href: "/contact", label: "Find Us" },
          ].map((link) => (
            <Link
              key={link.href}
              href={link.href}
              style={{
                display: "block",
                fontSize: 14,
                color: "rgba(253,250,245,0.45)",
                textDecoration: "none",
                marginBottom: 12,
                fontWeight: 500,
                transition: "color 0.2s",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.color = "#fdfaf5")}
              onMouseLeave={(e) => (e.currentTarget.style.color = "rgba(253,250,245,0.45)")}
            >
              {link.label}
            </Link>
          ))}
        </div>

        {/* Hours */}
        <div>
          <p
            style={{
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#8a847e",
              marginBottom: 20,
              fontWeight: 700,
            }}
          >
            Hours
          </p>
          {[
            ["Tue – Thu", "11am – 9pm"],
            ["Fri – Sat", "11am – 10pm"],
            ["Sunday", "12pm – 8pm"],
            ["Monday", "Closed"],
          ].map(([day, hrs]) => (
            <div
              key={day}
              style={{
                display: "flex",
                justifyContent: "space-between",
                gap: 16,
                fontSize: 13,
                color: hrs === "Closed" ? "#8a847e" : "rgba(253,250,245,0.5)",
                marginBottom: 10,
              }}
            >
              <span style={{ color: hrs === "Closed" ? "#8a847e" : "rgba(253,250,245,0.8)", fontWeight: 600 }}>{day}</span>
              <span>{hrs}</span>
            </div>
          ))}
        </div>

        {/* Contact */}
        <div>
          <p
            style={{
              fontSize: 11,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              color: "#8a847e",
              marginBottom: 20,
              fontWeight: 700,
            }}
          >
            Contact
          </p>
          <p style={{ fontSize: 13, color: "#8a847e", marginBottom: 4 }}>958 Cole Harbour Rd</p>
          <p style={{ fontSize: 13, color: "#8a847e", marginBottom: 20 }}>Dartmouth, NS, Canada</p>
          <a
            href="tel:9024122111"
            style={{ display: "block", fontSize: 14, color: "rgba(253,250,245,0.6)", textDecoration: "none", marginBottom: 10, fontWeight: 600 }}
          >
            (902) 412-2111
          </a>
          <a
            href="mailto:smoothsbbqinfo@gmail.com"
            style={{ display: "block", fontSize: 13, color: "rgba(253,250,245,0.45)", textDecoration: "none", marginBottom: 10 }}
          >
            smoothsbbqinfo@gmail.com
          </a>
          <div style={{ display: "flex", gap: 16, marginTop: 16 }}>
            <a
              href="https://instagram.com/smoothbbq902"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 13, color: "#e61e25", textDecoration: "none", fontWeight: 700 }}
            >
              Instagram
            </a>
            <a
              href="https://www.facebook.com/profile.php?id=61564138372741"
              target="_blank"
              rel="noopener noreferrer"
              style={{ fontSize: 13, color: "#e61e25", textDecoration: "none", fontWeight: 700 }}
            >
              Facebook
            </a>
          </div>
        </div>
      </div>

      <div
        style={{
          maxWidth: 1100,
          margin: "48px auto 0",
          paddingTop: 24,
          paddingBottom: 32,
          borderTop: "1px solid rgba(255,255,255,0.04)",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          flexWrap: "wrap",
          gap: 8,
          position: "relative",
        }}
      >
        <p style={{ fontSize: 12, color: "#3a3a3a" }}>
          © {new Date().getFullYear()} Mr. Smooth&apos;s BBQ & Smokehouse. All rights reserved.
        </p>
        <p style={{ fontSize: 12, color: "#3a3a3a" }}>
          Authentic Southern BBQ · Halifax, NS
        </p>
      </div>
    </footer>
  );
}
