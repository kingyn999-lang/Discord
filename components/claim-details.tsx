"use client"

import { useState } from "react"

const RED = "#CC0000"
const BLUSH = "#FFF5F5"
const GRAY = "#888888"
const CLAIM_URL = "https://giftclick.org/aff_c?offer_id=250&aff_id=196363"

const STEPS = [
  { n: "1", text: "Click the button below" },
  { n: "2", text: "Enter your basic info" },
  { n: "3", text: "Complete 4\u20135 deals" },
  { n: "4", text: "Claim your Target shopping credit" },
]

const FAQ = [
  {
    q: "How long does it take?",
    a: "Most members finish in just a few minutes. The quicker you complete the steps, the sooner your reward is verified.",
  },
  {
    q: "How many deals do I have to do?",
    a: "You'll need to complete 4\u20135 quick deals to unlock your reward.",
  },
  {
    q: "When will I receive my reward?",
    a: "Rewards are typically delivered shortly after all required deals are verified.",
  },
]

function Chevron({ open }: { open: boolean }) {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke={RED}
      strokeWidth="2.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      style={{
        display: "block",
        flexShrink: 0,
        transform: open ? "rotate(180deg)" : "rotate(0deg)",
        transition: "transform 0.2s ease",
      }}
      aria-hidden="true"
    >
      <polyline points="6 9 12 15 18 9" />
    </svg>
  )
}

export function ClaimDetails() {
  const [openIndex, setOpenIndex] = useState<number | null>(1)

  return (
    <section
      style={{
        backgroundColor: BLUSH,
        padding: "8px 20px 48px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      {/* Instructions list */}
      <div
        style={{
          width: "100%",
          maxWidth: 480,
          backgroundColor: "#FFF0F0",
          border: `1px solid ${RED}`,
          borderRadius: 16,
          overflow: "hidden",
        }}
      >
        {STEPS.map((s, i) => (
          <div
            key={s.n}
            style={{
              display: "flex",
              alignItems: "center",
              gap: 16,
              padding: "18px 20px",
              borderTop: i === 0 ? "none" : "1px solid rgba(204,0,0,0.15)",
            }}
          >
            <span
              style={{
                width: 40,
                height: 40,
                flexShrink: 0,
                borderRadius: 999,
                backgroundColor: RED,
                color: "#FFF0F0",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 16,
                fontWeight: 800,
              }}
            >
              {s.n}
            </span>
            <span style={{ fontSize: 17, fontWeight: 700, color: "#1A1A1A" }}>
              {s.text}
            </span>
          </div>
        ))}
      </div>

      {/* Claim button (redirects) */}
      <a
        href={CLAIM_URL}
        style={{
          width: "100%",
          maxWidth: 480,
          marginTop: 28,
          backgroundColor: RED,
          color: "#FFF0F0",
          borderRadius: 12,
          padding: "20px 24px",
          fontSize: 18,
          fontWeight: 800,
          textAlign: "center",
          textDecoration: "none",
          display: "block",
        }}
      >
        Claim Your Reward
      </a>
      <p style={{ fontSize: 13, color: GRAY, margin: 0, marginTop: 12 }}>
        Takes only a few minutes
      </p>

      {/* FAQ accordion */}
      <div
        style={{
          width: "100%",
          maxWidth: 480,
          marginTop: 40,
          display: "flex",
          flexDirection: "column",
          gap: 16,
        }}
      >
        {FAQ.map((item, i) => {
          const open = openIndex === i
          return (
            <div
              key={item.q}
              style={{
                backgroundColor: "#FFF0F0",
                border: "1px solid rgba(204,0,0,0.15)",
                borderRadius: 16,
                overflow: "hidden",
              }}
            >
              <button
                onClick={() => setOpenIndex(open ? null : i)}
                aria-expanded={open}
                style={{
                  width: "100%",
                  background: "none",
                  border: "none",
                  cursor: "pointer",
                  padding: "20px 22px",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: 12,
                  textAlign: "left",
                }}
              >
                <span style={{ fontSize: 17, fontWeight: 700, color: "#1A1A1A" }}>
                  {item.q}
                </span>
                <Chevron open={open} />
              </button>
              {open && (
                <p
                  style={{
                    margin: 0,
                    padding: "0 22px 20px",
                    fontSize: 15,
                    lineHeight: 1.5,
                    color: GRAY,
                  }}
                >
                  {item.a}
                </p>
              )}
            </div>
          )
        })}
      </div>
    </section>
  )
}
