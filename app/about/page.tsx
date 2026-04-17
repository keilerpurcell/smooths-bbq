import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Our Story | Mr. Smooth's BBQ & Smokehouse",
  description:
    "From a secondhand vertical smoker to the streets of Halifax — this is the story of Mr. Smooth's BBQ & Smokehouse. Est. 2023. Opening May 8th in Cole Harbour, Dartmouth NS.",
};

const timeline = [
  {
    year: "2023",
    title: "The Vertical Smoker",
    desc: "Three years ago, Mr. Smooth fired up a secondhand vertical smoker for the very first time. Didn't really know what he was doing — just knew he loved the smell of wood smoke and good food. The rest is obsession.",
  },
  {
    year: "2023",
    title: "Smooth's BBQ Is Born",
    desc: "Word got out fast. What started as backyard smoke sessions became Halifax's best-kept BBQ secret. People were driving across the city for a taste.",
  },
  {
    year: "2024",
    title: "Cole Harbour Calling",
    desc: "958 Cole Harbour Road. A brick-front spot with room to grow and a sign that stops traffic. The smoker was ready. The community rallied.",
  },
  {
    year: "2025",
    title: "Opening May 8th",
    desc: "Halifax, Dartmouth — we're coming. Mr. Smooth's BBQ & Smokehouse opens its doors May 8th. Grade AAA Brisket, Baby Back Ribs, Signature Fry Creations, and that mac & cheese you've been hearing about.",
  },
];

const values = [
  {
    title: "No shortcuts.",
    desc: "You can't rush the smoke. Every piece of meat goes through its full process — low heat, real wood, real time. The results speak for themselves.",
  },
  {
    title: "Grade AAA only.",
    desc: "We don't do average. Every cut of brisket is Grade AAA. That's the standard we set from day one and we're not moving off it.",
  },
  {
    title: "Community is everything.",
    desc: "Halifax and Dartmouth showed up for us when we were just a smoker in the yard. This restaurant is a tribute to that loyalty.",
  },
];

export default function AboutPage() {
  return (
    <div style={{ paddingTop: 64 }}>
      {/* Hero */}
      <section
        style={{
          padding: "100px 24px 120px",
          background: "#0a0a0a",
          position: "relative",
          overflow: "hidden",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: -300,
            right: -200,
            width: 800,
            height: 800,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(230,30,37,0.1) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <img
            src="/logo.png"
            alt="Mr. Smooth's BBQ Logo"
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
            Est. 2023 · Halifax, NS
          </p>
          <h1
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(60px, 12vw, 140px)",
              letterSpacing: "-0.01em",
              lineHeight: 0.85,
              marginBottom: 48,
              maxWidth: 800,
            }}
          >
            BORN FROM THE
            <br />
            <span style={{ color: "#e61e25" }}>SMOKE.</span>
          </h1>
          <p
            style={{
              fontSize: "clamp(16px, 1.8vw, 20px)",
              color: "rgba(253,250,245,0.6)",
              maxWidth: 580,
              lineHeight: 1.7,
            }}
          >
            Three years ago, Mr. Smooth fired up his first vertical smoker with no idea
            what he was doing — he just knew he loved the smell. What came next became
            Halifax&apos;s most anticipated BBQ opening.
          </p>
        </div>
      </section>

      {/* "The one that started it all" quote banner */}
      <div
        style={{
          background: "#e61e25",
          padding: "32px 24px",
          textAlign: "center",
        }}
      >
        <p
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(18px, 3vw, 32px)",
            letterSpacing: "0.08em",
            color: "#fff",
          }}
        >
          &ldquo;THE ONE THAT STARTED IT ALL.&rdquo; &nbsp;·&nbsp; AUTHENTIC SOUTHERN BBQ &nbsp;·&nbsp; COLE HARBOUR, NS
        </p>
      </div>

      {/* Timeline */}
      <section style={{ maxWidth: 1100, margin: "0 auto", padding: "120px 24px" }}>
        <p
          className="gold-text"
          style={{
            fontSize: 12,
            letterSpacing: "0.2em",
            textTransform: "uppercase",
            marginBottom: 16,
            fontWeight: 700,
          }}
        >
          The Journey
        </p>
        <h2
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(40px, 6vw, 80px)",
            letterSpacing: "-0.01em",
            marginBottom: 80,
            lineHeight: 0.9,
          }}
        >
          HOW WE GOT HERE.
        </h2>

        <div style={{ position: "relative" }}>
          {/* vertical line */}
          <div
            style={{
              position: "absolute",
              left: 47,
              top: 0,
              bottom: 0,
              width: 1,
              background: "rgba(255,255,255,0.05)",
            }}
          />

          <div style={{ display: "flex", flexDirection: "column", gap: 56 }}>
            {timeline.map((item, i) => (
              <div
                key={i}
                style={{ display: "flex", gap: 32, alignItems: "flex-start" }}
              >
                {/* Year bubble */}
                <div
                  style={{
                    flexShrink: 0,
                    width: 94,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  <div
                    style={{
                      width: 14,
                      height: 14,
                      borderRadius: "50%",
                      background: "#e61e25",
                      border: "3px solid #0a0a0a",
                      boxShadow: "0 0 0 1px #e61e25, 0 0 20px rgba(230,30,37,0.4)",
                      zIndex: 1,
                    }}
                  />
                  <span
                    style={{
                      fontFamily: "var(--font-bebas)",
                      fontSize: 20,
                      letterSpacing: "0.06em",
                      color: "#e61e25",
                    }}
                  >
                    {item.year}
                  </span>
                </div>

                {/* Content */}
                <div
                  style={{
                    flex: 1,
                    padding: "28px 32px",
                    border: "1px solid rgba(255,255,255,0.06)",
                    background: "#121212",
                  }}
                >
                  <div
                    style={{
                      fontSize: 18,
                      fontWeight: 700,
                      marginBottom: 12,
                      color: "#fdfaf5",
                      letterSpacing: "-0.01em",
                    }}
                  >
                    {item.title}
                  </div>
                  <p style={{ fontSize: 14, color: "#8a847e", lineHeight: 1.75 }}>
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section
        style={{
          background: "#121212",
          borderTop: "1px solid rgba(255,255,255,0.05)",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          padding: "120px 24px",
        }}
      >
        <div style={{ maxWidth: 1100, margin: "0 auto" }}>
          <p
            className="gold-text"
            style={{
              fontSize: 12,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              marginBottom: 16,
              fontWeight: 700,
            }}
          >
            What We Stand For
          </p>
          <h2
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(40px, 6vw, 80px)",
              letterSpacing: "-0.01em",
              marginBottom: 64,
              lineHeight: 0.9,
            }}
          >
            THE WAY WE DO IT.
          </h2>

          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))",
              gap: 2,
            }}
          >
            {values.map((v, i) => (
              <div
                key={i}
                style={{
                  padding: "48px 36px",
                  background: "#0a0a0a",
                  border: "1px solid rgba(255,255,255,0.04)",
                }}
              >
                <div
                  style={{
                    fontFamily: "var(--font-bebas)",
                    fontSize: 28,
                    letterSpacing: "0.02em",
                    color: "#e61e25",
                    marginBottom: 18,
                  }}
                >
                  {v.title}
                </div>
                <p style={{ fontSize: 15, color: "#8a847e", lineHeight: 1.75 }}>
                  {v.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quote + CTA */}
      <section
        style={{
          padding: "140px 24px",
          textAlign: "center",
          maxWidth: 800,
          margin: "0 auto",
        }}
      >
        <div
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: "clamp(40px, 7vw, 80px)",
            letterSpacing: "-0.01em",
            lineHeight: 1.0,
            color: "rgba(253,250,245,0.1)",
            marginBottom: 48,
          }}
        >
          &ldquo;COOK IT LIKE SOMEBODY&apos;S WATCHING.
          <br />
          EAT IT LIKE NOBODY IS.&rdquo;
        </div>
        <p
          style={{
            fontSize: 13,
            color: "#8a847e",
            letterSpacing: "0.12em",
            textTransform: "uppercase",
            marginBottom: 60,
          }}
        >
          — Mr. Smooth
        </p>
        <a
          href="https://www.facebook.com/profile.php?id=61564138372741"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            display: "inline-block",
            padding: "16px 40px",
            background: "#e61e25",
            color: "#fff",
            fontWeight: 700,
            fontSize: 14,
            textDecoration: "none",
            letterSpacing: "0.04em",
            textTransform: "uppercase",
          }}
        >
          Follow the Journey →
        </a>
      </section>
    </div>
  );
}
