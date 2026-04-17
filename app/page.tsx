"use client";

import Link from "next/link";

const features = [
  {
    name: "Grade AAA Brisket",
    desc: "12 hours over oak. Hand-sliced. Pink smoke ring guaranteed.",
    price: "$30 / LB",
    label: "Premium",
  },
  {
    name: "Loaded Brisket Fries",
    desc: "A massive mound of fries topped with chopped brisket.",
    price: "$35",
    label: "Signature",
  },
  {
    name: "Smoked Mac & Cheese",
    desc: "Four-cheese creamy masterclass with a pit-smoked crust.",
    price: "$6",
    label: "Fan Fav",
  },
];

const reviews = [
  {
    text: "Best BBQ I've had outside of Texas. The brisket is unreal.",
    author: "Marcus T.",
  },
  {
    text: "That mac & cheese alone is worth the trip. Everything is fire.",
    author: "Keisha R.",
  },
  {
    text: "Been following the truck for years. The restaurant is even better.",
    author: "DeShawn M.",
  },
];

export default function Home() {
  return (
    <>
      <section
        style={{
          minHeight: "90vh",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          padding: "160px 24px 100px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(circle at 50% 50%, rgba(230,30,37,0.15) 0%, transparent 60%)",
            pointerEvents: "none",
          }}
        />

        <img
          src="/logo.png"
          alt="Mr. Smooth's BBQ shield"
          style={{
            height: 180,
            width: "auto",
            marginBottom: 32,
            filter: "drop-shadow(0 20px 40px rgba(0,0,0,0.5))",
            zIndex: 1,
          }}
        />

        <p
          className="gold-text"
          style={{
            fontSize: 12,
            letterSpacing: "0.3em",
            textTransform: "uppercase",
            marginBottom: 20,
            fontWeight: 700,
            zIndex: 1,
          }}
        >
          HALIFAX · DARTMOUTH · COLE HARBOUR
        </p>

        <h1
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(60px, 15vw, 180px)",
            lineHeight: 0.85,
            letterSpacing: "-0.01em",
            marginBottom: 32,
            color: "#fdfaf5",
          }}
        >
          MR. SMOOTH’S
          <br />
          <span style={{ color: "#e61e25" }}>SMOKEHOUSE</span>
        </h1>

        <div
          style={{
            padding: "8px 20px",
            background: "#e61e25",
            color: "#fff",
            fontFamily: "var(--font-bebas)",
            fontSize: 24,
            letterSpacing: "0.05em",
            marginBottom: 40,
            transform: "rotate(-2deg)",
            boxShadow: "0 10px 30px rgba(230,30, red, 0.3)",
          }}
        >
          OPENING MAY 8TH!
        </div>

        <p
          style={{
            fontSize: "clamp(16px, 2vw, 20px)",
            color: "rgba(253,250,245,0.6)",
            maxWidth: 500,
            lineHeight: 1.6,
            marginBottom: 48,
          }}
        >
          Authentic wood-fired Southern Style BBQ. <br />
          Taking low & slow to a Grade AAA level.
        </p>

        <div style={{ display: "flex", gap: 16, flexWrap: "wrap", justifyContent: "center" }}>
          <Link
            href="/menu"
            style={{
              padding: "16px 36px",
              borderRadius: 4,
              background: "#fdfaf5",
              color: "#0a0a0a",
              fontWeight: 700,
              fontSize: 14,
              textDecoration: "none",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Peep the Menu
          </Link>
          <a
            href="https://www.facebook.com/profile.php?id=61564138372741"
            target="_blank"
            rel="noopener noreferrer"
            style={{
              padding: "16px 36px",
              borderRadius: 4,
              border: "1px solid rgba(255,255,255,0.15)",
              color: "#fdfaf5",
              fontWeight: 700,
              fontSize: 14,
              textDecoration: "none",
              letterSpacing: "0.04em",
              textTransform: "uppercase",
            }}
          >
            Follow the Smoke
          </a>
        </div>
      </section>

      {/* PIT SPECIALS */}
      <section
        style={{
          maxWidth: 1200,
          margin: "0 auto",
          padding: "120px 24px",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-end", marginBottom: 64, flexWrap: "wrap", gap: 24 }}>
          <div>
            <p className="gold-text" style={{ fontSize: 13, letterSpacing: "0.15em", textTransform: "uppercase", marginBottom: 12, fontWeight: 700 }}>
              The Pit Lineup
            </p>
            <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(48px, 8vw, 100px)", lineHeight: 0.9 }}>
              AUTHENTIC <br />
              <span style={{ color: "#e61e25" }}>HARDWOOD SMOKE</span>
            </h2>
          </div>
          <Link href="/menu" style={{ color: "#fff", textDecoration: "none", fontSize: 14, fontWeight: 600, borderBottom: "1px solid #e61e25", paddingBottom: 4 }}>
            Full Menu Details →
          </Link>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 24 }}>
          {features.map((item, i) => (
            <div
              key={i}
              style={{
                padding: "48px 40px",
                background: "#121212",
                border: "1px solid rgba(255,255,255,0.05)",
                display: "flex",
                flexDirection: "column",
                transition: "transform 0.3s ease",
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = "translateY(-8px)")}
              onMouseLeave={(e) => (e.currentTarget.style.transform = "translateY(0)")}
            >
              <span style={{ fontSize: 11, color: "#e61e25", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 16 }}>
                {item.label}
              </span>
              <h3 style={{ fontFamily: "var(--font-bebas)", fontSize: 40, letterSpacing: "0.02em", marginBottom: 16 }}>
                {item.name}
              </h3>
              <p style={{ color: "#8a847e", fontSize: 15, lineHeight: 1.6, marginBottom: 32, flex: 1 }}>
                {item.desc}
              </p>
              <div style={{ fontFamily: "var(--font-bebas)", fontSize: 24, color: "#fcc21b" }}>
                {item.price}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* HIRING BANNER */}
      <section style={{ background: "#e61e25", padding: "80px 24px", textAlign: "center" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <h2 style={{ fontFamily: "var(--font-bebas)", fontSize: "clamp(40px, 6vw, 72px)", color: "#fff", marginBottom: 16 }}>
            WE&apos;RE HIRING SERVERS
          </h2>
          <p style={{ color: "rgba(255,255,255,0.9)", fontSize: 18, marginBottom: 32 }}>
            Join the cleanest, meanest BBQ crew in Cole Harbour. <br />
            Opening May 8th — We want you on the squad.
          </p>
          <a
            href="mailto:mrsmoothinfo@gmail.com"
            style={{
              display: "inline-block",
              background: "#0a0a0a",
              color: "#fff",
              padding: "16px 40px",
              fontSize: 14,
              fontWeight: 700,
              textTransform: "uppercase",
              textDecoration: "none",
              letterSpacing: "0.05em"
            }}
          >
            Send Resume
          </a>
        </div>
      </section>

      {/* REVIEWS */}
      <section
        style={{
          background: "#141414",
          borderTop: "1px solid rgba(255,255,255,0.07)",
          borderBottom: "1px solid rgba(255,255,255,0.07)",
          padding: "80px 24px",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p
            style={{
              fontSize: 11,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#6b6560",
              marginBottom: 48,
              fontWeight: 500,
              textAlign: "center",
            }}
          >
            What People Are Saying
          </p>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
              gap: 24,
            }}
          >
            {reviews.map((r, i) => (
              <div
                key={i}
                style={{
                  padding: "28px",
                  border: "1px solid rgba(255,255,255,0.07)",
                  borderRadius: 16,
                  background: "#0d0d0d",
                }}
              >
                <div
                  style={{
                    fontSize: 18,
                    marginBottom: 16,
                    color: "#f5a623",
                    letterSpacing: 2,
                  }}
                >
                  ★★★★★
                </div>
                <p
                  style={{
                    fontSize: 15,
                    lineHeight: 1.65,
                    color: "rgba(240,236,228,0.8)",
                    marginBottom: 16,
                  }}
                >
                  &quot;{r.text}&quot;
                </p>
                <p style={{ fontSize: 12, color: "#6b6560", fontWeight: 600 }}>
                  — {r.author}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CONTACT CTA */}
      <section
        style={{
          padding: "160px 24px",
          textAlign: "center",
          maxWidth: 900,
          margin: "0 auto",
          position: "relative"
        }}
      >
        <p className="gold-text" style={{ fontSize: 13, letterSpacing: "0.2em", textTransform: "uppercase", marginBottom: 24, fontWeight: 700 }}>
          Cole Harbour Road
        </p>
        <h2
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(50px, 10vw, 120px)",
            letterSpacing: "-0.01em",
            lineHeight: 0.85,
            marginBottom: 40,
          }}
        >
          AUTHENTIC SMOKE <br />
          <span style={{ color: "#e61e25" }}>HEADING YOUR WAY.</span>
        </h2>
        <div style={{ display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap", marginBottom: 48 }}>
          <div>
            <span style={{ display: "block", fontSize: 12, color: "#8a847e", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Email Us</span>
            <a href="mailto:smoothsbbqinfo@gmail.com" style={{ color: "#fff", textDecoration: "none", fontWeight: 600 }}>smoothsbbqinfo@gmail.com</a>
          </div>
          <div>
            <span style={{ display: "block", fontSize: 12, color: "#8a847e", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 8 }}>Call Us</span>
            <a href="tel:9024122111" style={{ color: "#fff", textDecoration: "none", fontWeight: 600 }}>(902) 412-2111</a>
          </div>
        </div>
        <a
          href="https://www.facebook.com/profile.php?id=61564138372741"
          target="_blank"
          style={{
            display: "inline-block",
            padding: "16px 40px",
            background: "transparent",
            border: "1px solid #e61e25",
            color: "#e61e25",
            fontWeight: 700,
            fontSize: 14,
            textDecoration: "none",
            letterSpacing: "0.02em",
            textTransform: "uppercase"
          }}
        >
          Follow for Opening Alerts
        </a>
      </section>
    </>
  );
}
