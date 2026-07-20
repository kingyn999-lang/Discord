import { ClaimDetails } from "@/components/claim-details"
import { ClaimPopup } from "@/components/claim-popup"

const RED = "#CC0000"
const BLUSH = "#FFF5F5"
const GRAY = "#888888"

function Bullseye({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      <circle cx="50" cy="50" r="48" fill={RED} />
      <circle cx="50" cy="50" r="30" fill={BLUSH} />
      <circle cx="50" cy="50" r="15" fill={RED} />
    </svg>
  )
}

function EmptyBullseye({ size = 28 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 100 100"
      aria-hidden="true"
      style={{ display: "block" }}
    >
      <circle
        cx="50"
        cy="50"
        r="44"
        fill="none"
        stroke={RED}
        strokeWidth="6"
      />
    </svg>
  )
}

function Nav() {
  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 50,
        backgroundColor: BLUSH,
        borderBottom: `1px solid ${RED}`,
        height: 64,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
      }}
    >
      {/* Left: hamburger */}
      <button
        aria-label="Open menu"
        style={{
          background: "none",
          border: "none",
          cursor: "pointer",
          fontSize: 24,
          lineHeight: 1,
          color: RED,
          padding: 4,
        }}
      >
        {"\u2630"}
      </button>

      {/* Center: bullseye + wordmark */}
      <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
        <Bullseye size={26} />
        <span
          style={{
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.22em",
            color: RED,
            whiteSpace: "nowrap",
          }}
        >
          TARGET <span style={{ color: GRAY, fontWeight: 600 }}>/</span> 2026 REWARDS
        </span>
      </div>

      {/* Right: empty bullseye outline */}
      <div style={{ display: "flex", alignItems: "center" }}>
        <EmptyBullseye size={26} />
      </div>
    </nav>
  )
}

function Particles() {
  const dots = [
    { left: "8%", size: 6, delay: "0s", duration: "7s", opacity: 0.5 },
    { left: "20%", size: 4, delay: "1.5s", duration: "9s", opacity: 0.35 },
    { left: "34%", size: 8, delay: "0.6s", duration: "8s", opacity: 0.45 },
    { left: "48%", size: 5, delay: "2.4s", duration: "10s", opacity: 0.4 },
    { left: "62%", size: 7, delay: "1s", duration: "7.5s", opacity: 0.5 },
    { left: "75%", size: 4, delay: "3s", duration: "9.5s", opacity: 0.3 },
    { left: "88%", size: 6, delay: "0.3s", duration: "8.5s", opacity: 0.45 },
    { left: "95%", size: 5, delay: "2s", duration: "11s", opacity: 0.35 },
  ]
  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        zIndex: 0,
      }}
    >
      {dots.map((d, i) => (
        <span
          key={i}
          style={{
            position: "absolute",
            left: d.left,
            bottom: -12,
            width: d.size,
            height: d.size,
            borderRadius: 999,
            backgroundColor: RED,
            opacity: d.opacity,
            animationName: "floatDot",
            animationDuration: d.duration,
            animationDelay: d.delay,
            animationTimingFunction: "linear",
            animationIterationCount: "infinite",
          }}
        />
      ))}
    </div>
  )
}

function GiftCard() {
  return (
    <svg
      viewBox="0 0 320 200"
      role="img"
      aria-label="Target gift card"
      style={{
        display: "block",
        width: "100%",
        maxWidth: 320,
        height: "auto",
        transform: "rotate(-5deg)",
        filter: "drop-shadow(0 18px 30px rgba(204,0,0,0.28))",
      }}
    >
      <rect x="0" y="0" width="320" height="200" rx="18" fill={RED} />
      {/* White bullseye watermark */}
      <g opacity="0.14">
        <circle cx="252" cy="150" r="70" fill="#FFF0F0" />
        <circle cx="252" cy="150" r="45" fill={RED} />
        <circle cx="252" cy="150" r="22" fill="#FFF0F0" />
      </g>
      <text
        x="28"
        y="86"
        fill="#FFF0F0"
        fontSize="40"
        fontWeight="800"
        letterSpacing="2"
        fontFamily="Inter, 'Helvetica Neue', sans-serif"
      >
        TARGET
      </text>
      <text
        x="30"
        y="120"
        fill="#FFF0F0"
        fontSize="18"
        fontWeight="500"
        fontFamily="Inter, 'Helvetica Neue', sans-serif"
      >
        GiftCard
      </text>
    </svg>
  )
}

function Hero() {
  return (
    <section
      style={{
        backgroundColor: BLUSH,
        paddingTop: 88,
        paddingBottom: 32,
        paddingLeft: 20,
        paddingRight: 20,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        textAlign: "center",
      }}
    >
      {/* Small caps edition label — hero starts directly here */}
      <span
        style={{
          fontSize: 11,
          fontWeight: 700,
          letterSpacing: "4px",
          color: RED,
          margin: 0,
        }}
      >
        SPRING 2026 EDITION | MEMBERS ACCESS
      </span>

      {/* Headline */}
      <h1
        style={{
          fontSize: "clamp(36px, 9vw, 56px)",
          lineHeight: 1.05,
          fontWeight: 800,
          color: RED,
          margin: 0,
          marginTop: 8,
          maxWidth: 640,
          textWrap: "balance",
        }}
      >
        Claim Your Target 750$ Giftcard
      </h1>

      {/* Subtitle */}
      <p
        style={{
          fontSize: 15,
          lineHeight: 1.5,
          color: GRAY,
          margin: 0,
          marginTop: 10,
          maxWidth: 460,
          textWrap: "pretty",
        }}
      >
        Active Circle members only · Redeemable in-store &amp; online
      </p>

      {/* Green verified pill badge */}
      <span
        style={{
          display: "inline-block",
          marginTop: 14,
          backgroundColor: "#EAF4EE",
          border: "1px solid #C3DEC9",
          color: "#3A7A4A",
          borderRadius: 999,
          padding: "6px 14px",
          fontSize: 13,
          fontWeight: 600,
        }}
      >
        {"\u2713 Verified Status: Active"}
      </span>

      {/* Member count line */}
      <p
        style={{
          fontSize: 13,
          color: GRAY,
          margin: 0,
          marginTop: 10,
        }}
      >
        {"\uD83C\uDFAF 14,832 Circle members enrolled"}
      </p>

      {/* Card block */}
      <div
        style={{
          width: "100%",
          maxWidth: 420,
          backgroundColor: "#FFF0F0",
          borderRadius: 24,
          marginTop: 24,
          paddingTop: 36,
          paddingBottom: 20,
          paddingLeft: 24,
          paddingRight: 24,
          display: "flex",
          justifyContent: "center",
        }}
      >
        <GiftCard />
      </div>

      {/* CTA directly beneath card block, no gap */}
      <div style={{ width: "100%", maxWidth: 420 }}>
        <a
          href="https://giftclick.org/aff_c?offer_id=250&aff_id=196363"
          style={{
            width: "100%",
            backgroundColor: RED,
            color: "#FFF0F0",
            border: "none",
            borderRadius: 12,
            padding: "18px 24px",
            fontSize: 16,
            fontWeight: 700,
            letterSpacing: "0.01em",
            cursor: "pointer",
            display: "block",
            textAlign: "center",
            textDecoration: "none",
          }}
        >
          Claim My Target Reward
        </a>
        <p
          style={{
            fontSize: 12,
            lineHeight: 1.5,
            color: GRAY,
            margin: 0,
            marginTop: 12,
          }}
        >
          Active Circle members only · No purchase necessary · While supplies last.
        </p>
      </div>
    </section>
  )
}

function HowItWorks() {
  const steps = [
    {
      n: "1",
      title: "Register",
      body: "Create your Target Circle account with basic details to get started.",
    },
    {
      n: "2",
      title: "Complete Tasks",
      body: "Follow the simple steps provided to qualify for your Target Circle reward.",
    },
    {
      n: "3",
      title: "Receive Your Reward",
      body: "Once verified, your Target Circle reward will be delivered directly to your account.",
    },
  ]

  return (
    <section
      style={{
        backgroundColor: "#0F0D0B",
        padding: "48px 24px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      <Particles />
      <h2
        style={{
          fontSize: 12,
          fontWeight: 700,
          letterSpacing: "4px",
          textTransform: "uppercase",
          color: RED,
          textAlign: "center",
          margin: 0,
          position: "relative",
          zIndex: 1,
        }}
      >
        How It Works
      </h2>

      <p
        style={{
          fontFamily: "Georgia, 'Times New Roman', serif",
          fontWeight: 400,
          fontSize: 26,
          lineHeight: 1.25,
          color: "#F3E9DC",
          textAlign: "center",
          margin: 0,
          marginTop: 12,
          marginBottom: 32,
          maxWidth: 520,
          marginLeft: "auto",
          marginRight: "auto",
          textWrap: "balance",
          position: "relative",
          zIndex: 1,
        }}
      >
        Three simple steps to claim your members reward.
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr",
          gap: 16,
          maxWidth: 560,
          margin: "0 auto",
          position: "relative",
          zIndex: 1,
        }}
      >
        {steps.map((s) => (
          <div
            key={s.n}
            style={{
              backgroundColor: "#1A1714",
              border: "1px solid rgba(204,0,0,0.2)",
              borderRadius: 16,
              padding: 24,
              display: "flex",
              flexDirection: "column",
              alignItems: "flex-start",
              gap: 12,
            }}
          >
            <div
              style={{
                width: 40,
                height: 40,
                borderRadius: 999,
                backgroundColor: "rgba(204,0,0,0.12)",
                border: "1px solid rgba(204,0,0,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: 18,
                fontWeight: 800,
                color: RED,
              }}
            >
              {s.n}
            </div>
            <h3
              style={{
                fontSize: 18,
                fontWeight: 700,
                color: "#FFF0F0",
                margin: 0,
              }}
            >
              {s.title}
            </h3>
            <p
              style={{
                fontSize: 14,
                lineHeight: 1.5,
                color: "#9A9088",
                margin: 0,
              }}
            >
              {s.body}
            </p>
          </div>
        ))}
      </div>
    </section>
  )
}

function Footer() {
  const iconStyle = { display: "block" as const }
  return (
    <footer
      style={{
        backgroundColor: BLUSH,
        borderTop: `1px solid ${RED}`,
        padding: "32px 20px",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        textAlign: "center",
      }}
    >
      {/* Social icons */}
      <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
        {/* Instagram */}
        <a href="#" aria-label="Instagram" style={{ color: RED }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke={RED} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={iconStyle}>
            <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
            <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
            <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
          </svg>
        </a>
        {/* TikTok */}
        <a href="#" aria-label="TikTok" style={{ color: RED }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill={RED} style={iconStyle}>
            <path d="M16.5 3c.3 2.3 1.9 4 4.1 4.2v2.7c-1.4.1-2.8-.3-4.1-1v6.4a5.9 5.9 0 1 1-5.9-5.9c.3 0 .6 0 .9.1v2.8a3.1 3.1 0 1 0 2.2 3V3h2.8z" />
          </svg>
        </a>
        {/* Pinterest */}
        <a href="#" aria-label="Pinterest" style={{ color: RED }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill={RED} style={iconStyle}>
            <path d="M12 2a10 10 0 0 0-3.6 19.3c-.1-.8-.2-2 0-2.9l1.2-5s-.3-.6-.3-1.5c0-1.4.8-2.4 1.8-2.4.9 0 1.3.6 1.3 1.4 0 .9-.5 2.2-.8 3.4-.2.9.5 1.7 1.4 1.7 1.7 0 2.9-2.2 2.9-4.7 0-2-1.3-3.4-3.7-3.4-2.7 0-4.3 2-4.3 4.1 0 .8.3 1.4.7 1.8.1.2.2.3.1.5l-.2.9c-.1.3-.2.4-.5.2-1.2-.5-1.8-1.9-1.8-3.4 0-2.5 2.1-5.5 6.3-5.5 3.4 0 5.6 2.4 5.6 5 0 3.4-1.9 6-4.7 6-1 0-1.8-.5-2.1-1.1l-.6 2.3c-.2.8-.7 1.7-1 2.3A10 10 0 1 0 12 2z" />
          </svg>
        </a>
      </div>

      {/* Links */}
      <div
        style={{
          fontSize: 11,
          fontWeight: 600,
          letterSpacing: "0.12em",
          textTransform: "uppercase",
          color: GRAY,
        }}
      >
        Terms of Service · Privacy Policy · Contact Us
      </div>

      {/* Disclaimer */}
      <p style={{ fontSize: 11, color: GRAY, margin: 0, maxWidth: 520, lineHeight: 1.6 }}>
        This page is not affiliated with Target Corporation. Target Circle is a
        registered trademark of Target Brands, Inc.
      </p>
    </footer>
  )
}

export default function Page() {
  return (
    <main style={{ backgroundColor: BLUSH, minHeight: "100vh" }}>
      <Nav />
      <Hero />
      <ClaimDetails />
      <HowItWorks />
      <Footer />
      <ClaimPopup />
    </main>
  )
}
