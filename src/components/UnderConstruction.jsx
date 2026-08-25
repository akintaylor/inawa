import { useEffect, useState } from "react";
import Logo from "./Logo.jsx";

const EMAIL = "inawaltd@gmail.com";
const WHATSAPP = "https://wa.me/2347067073072";
const INSTAGRAM = "https://instagram.com/inawaltd";

const mono = "'Martian Mono', ui-monospace, monospace";
const display = "'Bricolage Grotesque', Helvetica, sans-serif";
const body = "'Instrument Sans', Helvetica, sans-serif";

const socialBtn = {
  display: "inline-flex",
  alignItems: "center",
  gap: 8,
  padding: "10px clamp(13px, 3.5vw, 18px)",
  borderRadius: 999,
  border: "1px solid rgba(149,234,255,0.28)",
  color: "#EAF4FA",
  fontSize: 14,
};

function useGuestReach() {
  const [guests, setGuests] = useState(null);

  useEffect(() => {
    const url = import.meta.env.DEV ? "/api/rentals" : "/rentals.json";
    let cancelled = false;

    fetch(url)
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data) => {
        if (cancelled || typeof data?.rented !== "number") return;
        setGuests(data.rented * 10);
      })
      .catch(() => {
        if (!cancelled) setGuests(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return guests;
}

function formatGuests(n) {
  if (n == null) return null;
  return n.toLocaleString("en-US");
}

function InstagramIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="17.2" cy="6.8" r="1.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <path d="M20.5 11.6a8.5 8.5 0 0 1-12.6 7.4L3.5 20.5l1.6-4.3A8.5 8.5 0 1 1 20.5 11.6Z" />
      <path d="M9 9.4c0 2.8 2.3 5.1 5.1 5.1l.9-1.4-1.9-.8-.9.9c-1-.5-1.8-1.3-2.3-2.3l.9-.9-.8-1.9L9 9.4Z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" style={{ display: "block" }}>
      <rect x="3" y="5" width="18" height="14" rx="3" />
      <path d="M4 7.5 12 13l8-5.5" />
    </svg>
  );
}

/** Temporary under-construction landing while the full site is in rebrand. */
export default function UnderConstruction() {
  const guests = useGuestReach();
  const guestsLabel = formatGuests(guests);

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflowX: "hidden",
        overflowY: "auto",
        background: "#0C2340",
        color: "#EAF4FA",
        fontFamily: body,
        WebkitFontSmoothing: "antialiased",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <header
        style={{
          flex: "none",
          display: "flex",
          alignItems: "center",
          gap: 11,
          padding: "14px clamp(16px, 4vw, 56px)",
        }}
      >
        <Logo size={32} />
        <span
          style={{
            fontFamily: display,
            fontSize: "clamp(12px, 1.2vw, 14px)",
            fontWeight: 600,
            letterSpacing: "0.24em",
            textTransform: "uppercase",
            paddingLeft: "0.24em",
            whiteSpace: "nowrap",
          }}
        >
          Ina Wa
        </span>
      </header>

      <main
        style={{
          flex: 1,
          minHeight: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: "clamp(18px, 4vh, 44px)",
          padding: "clamp(20px, 5vh, 64px) clamp(16px, 6vw, 72px)",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "clamp(96px, 22vw, 168px)",
            aspectRatio: "1",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: "6%",
              borderRadius: "50%",
              background: "radial-gradient(circle, rgba(149,234,255,0.28) 0%, rgba(149,234,255,0) 70%)",
            }}
          />
          <Logo size="100%" charging style={{ position: "relative", width: "100%", height: "100%" }} />
        </div>

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: "clamp(12px, 2vh, 20px)",
            textAlign: "center",
          }}
        >
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 8,
              padding: "6px 12px 6px 10px",
              maxWidth: "100%",
              borderRadius: 999,
              border: "1px solid rgba(255,198,41,0.32)",
              fontFamily: mono,
              fontSize: 10,
              letterSpacing: "0.06em",
              textTransform: "uppercase",
              color: "#FFC629",
            }}
          >
            <span
              style={{
                width: 7,
                height: 7,
                borderRadius: "50%",
                background: "#FFC629",
                animation: "softPulse 2s ease-in-out infinite",
              }}
            />
            <span>Under construction</span>
          </div>
          <h1
            style={{
              margin: 0,
              fontFamily: display,
              fontSize: "clamp(28px, 8vw, 68px)",
              lineHeight: 0.98,
              letterSpacing: "-0.035em",
              fontWeight: 700,
              textWrap: "balance",
            }}
          >
            We&apos;re charging up.
          </h1>
          <p
            style={{
              margin: 0,
              fontSize: "clamp(14px, 3.6vw, 18px)",
              lineHeight: 1.55,
              color: "#A9C2D8",
              maxWidth: 480,
              textWrap: "pretty",
            }}
          >
            Rebranding in progress, check back later 😉
          </p>
          {guestsLabel && (
            <span
              style={{
                fontSize: "clamp(12px, 3vw, 14px)",
                letterSpacing: "0.04em",
                color: "#7E9DB8",
                fontVariantNumeric: "tabular-nums",
              }}
            >
              Trusted by over {guestsLabel}+ event guests
            </span>
          )}
        </div>
      </main>

      <footer
        style={{
          flex: "none",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 14,
          padding: "12px clamp(14px, 4vw, 56px) 20px",
        }}
      >
        <div
          style={{
            display: "flex",
            flexWrap: "wrap",
            justifyContent: "center",
            alignItems: "center",
            gap: 8,
          }}
        >
          <a href={INSTAGRAM} target="_blank" rel="noopener noreferrer" style={socialBtn}>
            <InstagramIcon />
            <span>Instagram</span>
          </a>
          <a href={WHATSAPP} target="_blank" rel="noopener noreferrer" style={socialBtn}>
            <WhatsAppIcon />
            <span>WhatsApp</span>
          </a>
          <a href={`mailto:${EMAIL}`} style={socialBtn}>
            <EmailIcon />
            <span>Email</span>
          </a>
        </div>
        <span
          style={{
            fontFamily: mono,
            fontSize: 10,
            letterSpacing: "0.06em",
            color: "#5E7C99",
          }}
        >
          Lagos, Nigeria
        </span>
      </footer>
    </div>
  );
}
