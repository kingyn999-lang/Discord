"use client"

import { useEffect, useState } from "react"

const RED = "#CC0000"
const GRAY = "#888888"

const NAMES = [
  "Joe",
  "Nicolas",
  "Sophia",
  "Liam",
  "Emma",
  "Noah",
  "Olivia",
  "Mia",
  "Ethan",
  "Ava",
  "Lucas",
  "Isabella",
  "Mason",
  "Chloe",
  "Daniel",
  "Grace",
  "Henry",
  "Lily",
]

function randomName() {
  return NAMES[Math.floor(Math.random() * NAMES.length)]
}

export function ClaimPopup() {
  const [name, setName] = useState<string | null>(null)

  useEffect(() => {
    let hideTimer: ReturnType<typeof setTimeout>

    const show = () => {
      setName(randomName())
      hideTimer = setTimeout(() => setName(null), 3000)
    }

    // First popup shortly after load, then repeat every 10s.
    const initial = setTimeout(show, 2000)
    const interval = setInterval(show, 10000)

    return () => {
      clearTimeout(initial)
      clearTimeout(hideTimer)
      clearInterval(interval)
    }
  }, [])

  if (!name) return null

  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        position: "fixed",
        left: 16,
        bottom: 16,
        zIndex: 100,
        maxWidth: 320,
        backgroundColor: "#FFF0F0",
        border: `1px solid ${RED}`,
        borderRadius: 12,
        boxShadow: "0 10px 30px rgba(204,0,0,0.18)",
        padding: "12px 16px",
        display: "flex",
        alignItems: "center",
        gap: 12,
        animationName: "popupIn",
        animationDuration: "0.35s",
        animationTimingFunction: "ease-out",
      }}
    >
      {/* Small bullseye */}
      <svg width="28" height="28" viewBox="0 0 100 100" aria-hidden="true" style={{ display: "block", flexShrink: 0 }}>
        <circle cx="50" cy="50" r="48" fill={RED} />
        <circle cx="50" cy="50" r="30" fill="#FFF0F0" />
        <circle cx="50" cy="50" r="15" fill={RED} />
      </svg>
      <div style={{ lineHeight: 1.3 }}>
        <div style={{ fontSize: 14, fontWeight: 700, color: "#1A1A1A" }}>
          {name} successfully claimed 750$ giftcard
        </div>
        <div style={{ fontSize: 12, color: GRAY, marginTop: 2 }}>Just now</div>
      </div>
    </div>
  )
}
