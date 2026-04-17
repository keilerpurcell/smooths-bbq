"use client";

import { useState } from "react";
import Image from "next/image";
import { menuCategories, type MenuItem } from "@/data/menu";

// Category labels — no emojis, clean typography
const categoryLabels: Record<string, string> = {
  "meats": "Meats",
  "fry-creations": "Fry Creations",
  "combos": "Pit Combos",
  "premium": "Premium Meats",
  "sides": "Sides",
  "drinks": "Specialty Drinks",
};

function MenuItemCard({ item }: { item: MenuItem }) {
  const [hovered, setHovered] = useState(false);

  return (
    <div
      style={{
        padding: "28px 32px",
        border: `1px solid ${hovered ? "rgba(230,30,37,0.3)" : "rgba(255,255,255,0.06)"}`,
        background: hovered ? "#161616" : "#121212",
        display: "flex",
        flexDirection: "column",
        gap: 16,
        position: "relative",
        transition: "border-color 0.2s ease, background 0.2s ease",
        cursor: "default",
        overflow: "hidden",
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Hover photo — slides up from the bottom */}
      {item.image && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: hovered ? 1 : 0,
            transition: "opacity 0.35s ease",
            zIndex: 0,
            pointerEvents: "none",
          }}
        >
          <Image
            src={item.image}
            alt={item.name}
            fill
            sizes="(max-width: 768px) 100vw, 400px"
            style={{
              objectFit: "cover",
              objectPosition: "center",
            }}
          />
          {/* Dark overlay so text stays readable */}
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(to top, rgba(10,10,10,0.96) 30%, rgba(10,10,10,0.65) 100%)",
            }}
          />
        </div>
      )}

      {/* Card content — always on top */}
      <div style={{ position: "relative", zIndex: 1 }}>
        {/* Popular badge — TOP of card, before name, never overlaps price */}
        {item.popular && (
          <div
            style={{
              display: "inline-block",
              fontSize: 10,
              letterSpacing: "0.14em",
              textTransform: "uppercase",
              fontWeight: 800,
              padding: "3px 10px",
              marginBottom: 10,
              background: "rgba(230,30,37,0.12)",
              color: "#e61e25",
              border: "1px solid rgba(230,30,37,0.25)",
            }}
          >
            Popular
          </div>
        )}

        <div
          style={{
            fontSize: 17,
            fontWeight: 700,
            marginBottom: 8,
            color: "#fdfaf5",
            letterSpacing: "-0.01em",
            lineHeight: 1.3,
          }}
        >
          {item.name}
        </div>

        <p
          style={{
            fontSize: 13,
            color: hovered ? "rgba(253,250,245,0.75)" : "#8a847e",
            lineHeight: 1.65,
            transition: "color 0.2s ease",
            marginBottom: 20,
          }}
        >
          {item.description}
        </p>

        <div
          style={{
            fontFamily: "var(--font-bebas)",
            fontSize: 28,
            color: "#fcc21b",
            letterSpacing: "0.02em",
          }}
        >
          {item.price}
        </div>
      </div>
    </div>
  );
}

export default function MenuPage() {
  const [active, setActive] = useState(menuCategories[0].id);
  const category = menuCategories.find((c) => c.id === active)!;

  return (
    <div style={{ paddingTop: 64 }}>
      {/* Header */}
      <div
        style={{
          background: "#0a0a0a",
          borderBottom: "1px solid rgba(255,255,255,0.05)",
          padding: "80px 24px 0",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          aria-hidden
          style={{
            position: "absolute",
            top: -200,
            right: -300,
            width: 800,
            height: 800,
            borderRadius: "50%",
            background: "radial-gradient(circle, rgba(230,30,37,0.08) 0%, transparent 70%)",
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
          <h1
            style={{
              fontFamily: "var(--font-bebas)",
              fontSize: "clamp(60px, 10vw, 120px)",
              letterSpacing: "-0.01em",
              lineHeight: 0.9,
              marginBottom: 48,
            }}
          >
            THE PIT
            <br />
            <span style={{ color: "#e61e25" }}>MENU</span>
          </h1>

          {/* Category tabs — no emojis, clean */}
          <div
            style={{
              display: "flex",
              gap: 0,
              borderTop: "1px solid rgba(255,255,255,0.05)",
              overflowX: "auto",
              scrollbarWidth: "none",
            }}
          >
            {menuCategories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActive(cat.id)}
                style={{
                  padding: "16px 28px",
                  fontSize: 12,
                  fontWeight: 800,
                  letterSpacing: "0.1em",
                  textTransform: "uppercase",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                  color:
                    active === cat.id
                      ? "#e61e25"
                      : "rgba(253,250,245,0.3)",
                  borderBottom:
                    active === cat.id
                      ? "2px solid #e61e25"
                      : "2px solid transparent",
                  transition: "color 0.2s, border-color 0.2s",
                }}
              >
                {categoryLabels[cat.id] || cat.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Items */}
      <div style={{ maxWidth: 1100, margin: "0 auto", padding: "56px 24px 120px" }}>

        {/* Premium callout */}
        {active === "premium" && (
          <div
            style={{
              padding: "20px 28px",
              background: "rgba(252,194,27,0.06)",
              border: "1px solid rgba(252,194,27,0.18)",
              marginBottom: 40,
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <div>
              <p style={{ fontSize: 13, fontWeight: 800, color: "#fcc21b", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>
                Grade AAA Standard
              </p>
              <p style={{ fontSize: 13, color: "#8a847e" }}>
                We only use Grade AAA cuts. Every single time. That&apos;s not marketing — it&apos;s how we sleep at night.
              </p>
            </div>
          </div>
        )}

        {/* Fry Creations callout */}
        {active === "fry-creations" && (
          <div
            style={{
              padding: "20px 28px",
              background: "rgba(230,30,37,0.06)",
              border: "1px solid rgba(230,30,37,0.18)",
              marginBottom: 40,
            }}
          >
            <p style={{ fontSize: 13, fontWeight: 800, color: "#e61e25", marginBottom: 4, textTransform: "uppercase", letterSpacing: "0.08em" }}>
              Signature Creations
            </p>
            <p style={{ fontSize: 13, color: "#8a847e" }}>
              These aren&apos;t regular fries. The Loaded Brisket Fries and Pork Poutine are what we built our name on.
            </p>
          </div>
        )}

        {/* Drinks callout */}
        {active === "drinks" && (
          <div
            style={{
              padding: "48px 40px",
              background: "#0a0a0a",
              border: "1px solid rgba(255,255,255,0.06)",
              marginBottom: 48,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 32,
              textAlign: "center",
              position: "relative",
              overflow: "hidden",
            }}
          >
            {/* Background texture from the soda menu */}
            <div
              style={{
                position: "absolute",
                inset: 0,
                opacity: 0.15,
                background: "url(/soda-menu.jpg)",
                backgroundSize: "cover",
                backgroundPosition: "center",
                pointerEvents: "none",
                filter: "grayscale(1) brightness(0.5)",
              }}
            />

            <div style={{ position: "relative", zIndex: 1 }}>
              <img
                src="/dirty-soda-logo-premium.png"
                alt="Dirty Sodas Brand"
                style={{
                  height: 120,
                  width: "auto",
                  marginBottom: 24,
                  filter: "drop-shadow(0 10px 30px rgba(0,0,0,0.6))",
                }}
              />
              <p
                style={{
                  fontSize: 13,
                  fontWeight: 800,
                  color: "#fcc21b",
                  marginBottom: 12,
                  textTransform: "uppercase",
                  letterSpacing: "0.2em",
                }}
              >
                EST 2023 · HALIFAX, NS
              </p>
              <p
                style={{
                  fontSize: "clamp(16px, 2vw, 18px)",
                  color: "rgba(253,250,245,0.7)",
                  maxWidth: 600,
                  margin: "0 auto",
                  lineHeight: 1.7,
                }}
              >
                Our signature Southern-style remixes. Soda bases layered with
                house creams, fresh fruits, and syrups. $7.00 each.
              </p>
            </div>
          </div>
        )}

        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "center",
            marginBottom: 32,
          }}
        >
          <p
            style={{
              fontSize: 11,
              letterSpacing: "0.2em",
              textTransform: "uppercase",
              color: "#8a847e",
              fontWeight: 600,
            }}
          >
            {category.items.length} item{category.items.length !== 1 ? "s" : ""}
          </p>
          <p style={{ fontSize: 12, color: "rgba(253,250,245,0.25)", letterSpacing: "0.05em" }}>
            Hover to preview
          </p>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(320px, 1fr))",
            gap: 2,
          }}
        >
          {category.items.map((item) => (
            <MenuItemCard key={item.name} item={item} />
          ))}
        </div>

        {/* Combo explainer */}
        {active === "combos" && (
          <div
            style={{
              marginTop: 32,
              padding: "24px 32px",
              border: "1px solid rgba(255,255,255,0.05)",
              background: "#121212",
            }}
          >
            <p style={{ fontSize: 12, fontWeight: 800, color: "#fdfaf5", textTransform: "uppercase", letterSpacing: "0.1em", marginBottom: 10 }}>
              Available Meats
            </p>
            <p style={{ fontSize: 14, color: "#8a847e", lineHeight: 1.7 }}>
              Pulled Pork &nbsp;·&nbsp; Smoked Baby Back Ribs &nbsp;·&nbsp; Smoked Chicken Quarters
            </p>
          </div>
        )}

        <div
          style={{
            marginTop: 48,
            padding: "20px 28px",
            border: "1px solid rgba(255,255,255,0.04)",
            background: "#121212",
            fontSize: 13,
            color: "#8a847e",
            lineHeight: 1.75,
          }}
        >
          <strong style={{ color: "rgba(253,250,245,0.4)", display: "block", marginBottom: 4 }}>
            Note:
          </strong>
          Menu and pricing subject to change. Opening May 8th — 958 Cole Harbour Rd, Dartmouth NS.
        </div>
      </div>
    </div>
  );
}
