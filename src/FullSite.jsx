import { useCallback, useEffect, useRef, useState } from "react";
import LoadingScreen from "./components/LoadingScreen.jsx";
import Packages from "./components/Packages.jsx";
import Logo from "./components/Logo.jsx";

const NAV = ["Home", "How it works", "Packages", "Contact"];
const BREAKPOINT = 900;
const PHONE = "+2349095324051";
const EMAIL = "adebello98@gmail.com";
const ADDRESS = "Lagos, Nigeria";

const STEPS = [
  {
    n: "01",
    title: "Locate",
    body: "Find a nearby Ina Wa charging spot at our branded stations around the city.",
  },
  {
    n: "02",
    title: "Rent",
    body: "Pick up a fully charged powerbank for an hourly fee — lightweight, high-capacity, multi-port.",
  },
  {
    n: "03",
    title: "Return",
    body: "Drop it back at any Ina Wa station when you're done, or keep it for an extra fee.",
  },
];

const mono = "'Martian Mono', ui-monospace, monospace";
const display = "'Bricolage Grotesque', Helvetica, sans-serif";
const body = "'Instrument Sans', Helvetica, sans-serif";

function useNarrow() {
  const [narrow, setNarrow] = useState(
    typeof window !== "undefined" ? window.innerWidth < BREAKPOINT : false
  );
  useEffect(() => {
    const onResize = () => setNarrow(window.innerWidth < BREAKPOINT);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return narrow;
}

function useRentalCount() {
  const [rented, setRented] = useState(null);

  useEffect(() => {
    const url = import.meta.env.DEV ? "/api/rentals" : "/rentals.json";
    let cancelled = false;

    fetch(url)
      .then((res) => (res.ok ? res.json() : Promise.reject(res)))
      .then((data) => {
        if (!cancelled && typeof data?.rented === "number") setRented(data.rented);
      })
      .catch(() => {
        if (!cancelled) setRented(null);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  return rented;
}

function formatCount(n) {
  if (n == null) return "—";
  return n.toLocaleString("en-US");
}

/** Full marketing site — switch App.jsx back to this when the rebrand is ready. */
export default function FullSite() {
  const narrow = useNarrow();
  const rented = useRentalCount();
  const [current, setCurrent] = useState(0);
  const scroller = useRef(null);

  const panel = {
    height: narrow ? "auto" : "100%",
    minHeight: narrow ? "100%" : 0,
    overflowY: narrow ? "visible" : "hidden",
    justify: narrow ? "flex-start" : "center",
    align: narrow ? "stretch" : "center",
    display: narrow ? "flex" : "grid",
  };

  const goTo = useCallback((n) => {
    const el = scroller.current;
    const section = el?.querySelectorAll("section")[n];
    if (el && section) el.scrollTo({ top: section.offsetTop, behavior: "smooth" });
    setCurrent(n);
  }, []);

  const onScroll = useCallback(() => {
    const el = scroller.current;
    if (!el) return;
    let best = Infinity;
    let index = 0;
    el.querySelectorAll("section").forEach((section, n) => {
      const d = Math.abs(section.offsetTop - el.scrollTop);
      if (d < best) {
        best = d;
        index = n;
      }
    });
    setCurrent((c) => (c === index ? c : index));
  }, []);

  const field = (label, name, tall) => (
    <label style={{ display: "flex", flexDirection: "column", gap: 8 }}>
      <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: "#7E9DB8" }}>
        {label}
      </span>
      {tall ? (
        <textarea name={name} rows={3} required style={inputStyle} />
      ) : (
        <input name={name} type="text" required style={inputStyle} />
      )}
    </label>
  );

  const onContact = (e) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") || "").trim();
    const contact = String(data.get("contact") || "").trim();
    const message = String(data.get("message") || "").trim();
    const subject = encodeURIComponent(`Ina Wa enquiry from ${name || "website"}`);
    const bodyText = encodeURIComponent(`Name: ${name}\nContact: ${contact}\n\n${message}`);
    window.location.href = `mailto:${EMAIL}?subject=${subject}&body=${bodyText}`;
  };

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        overflow: "hidden",
        background: "#0C2340",
        color: "#EAF4FA",
        fontFamily: body,
        WebkitFontSmoothing: "antialiased",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <LoadingScreen />

      <header
        style={{
          flex: "none",
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "12px 24px",
          padding: "14px clamp(16px, 4vw, 56px)",
          borderBottom: "1px solid rgba(149,234,255,0.12)",
          background: "rgba(12,35,64,0.9)",
        }}
      >
        <div onClick={() => goTo(0)} style={{ display: "flex", alignItems: "center", gap: 11, cursor: "pointer" }}>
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
        </div>

        <nav
          style={{
            display: "flex",
            alignItems: "center",
            gap: "clamp(14px, 2.2vw, 30px)",
            maxWidth: "100%",
            overflowX: "auto",
            WebkitOverflowScrolling: "touch",
            scrollbarWidth: "none",
          }}
        >
          {NAV.map((label, n) => (
            <div
              key={label}
              onClick={() => goTo(n)}
              style={{
                position: "relative",
                display: "flex",
                flexDirection: "column",
                gap: 6,
                paddingBottom: 2,
                cursor: "pointer",
                fontSize: "clamp(13px, 1.2vw, 14.5px)",
                whiteSpace: "nowrap",
                flex: "none",
                color: "#A9C2D8",
              }}
            >
              <span>{label}</span>
              <span
                style={{
                  height: 2,
                  borderRadius: 2,
                  background: "#95EAFF",
                  opacity: n === current ? 1 : 0.22,
                  transition: "opacity 260ms ease",
                }}
              />
            </div>
          ))}
        </nav>
      </header>

      <div
        ref={scroller}
        onScroll={onScroll}
        style={{
          position: "relative",
          flex: 1,
          minHeight: 0,
          overflowX: "hidden",
          overflowY: "auto",
          scrollSnapType: narrow ? "none" : "y proximity",
          scrollBehavior: "smooth",
        }}
      >
        {/* Home */}
        <section
          data-screen-label="Home"
          style={{
            width: "100%",
            height: panel.height,
            minHeight: panel.minHeight,
            flex: "none",
            scrollSnapAlign: "start",
            overflowX: "hidden",
            overflowY: panel.overflowY,
            display: panel.display,
            flexDirection: "column",
            gridTemplateColumns: "1.05fr 0.95fr",
            gap: "clamp(24px, 4vw, 60px)",
            alignItems: panel.align,
            padding: "clamp(20px, 4vh, 56px) clamp(16px, 4vw, 56px)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: "clamp(14px, 2.2vh, 24px)", minWidth: 0 }}>
            <div
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 10,
                padding: "6px 13px 6px 10px",
                borderRadius: 999,
                border: "1px solid rgba(149,234,255,0.28)",
                fontFamily: mono,
                fontSize: 10,
                letterSpacing: "0.06em",
                textTransform: "uppercase",
                color: "#95EAFF",
              }}
            >
              <span style={{ width: 7, height: 7, borderRadius: "50%", background: "#95EAFF", animation: "softPulse 2s ease-in-out infinite" }} />
              <span>Lagos · Powerbank rental</span>
            </div>
            <h1
              style={{
                margin: 0,
                fontFamily: display,
                fontSize: "clamp(30px, 4.6vw, 66px)",
                lineHeight: 0.98,
                letterSpacing: "-0.035em",
                fontWeight: 700,
                textWrap: "balance",
              }}
            >
              Ina Wa keeps you powered.
            </h1>
            <p
              style={{
                margin: 0,
                fontSize: "clamp(15px, 1.3vw, 18px)",
                lineHeight: 1.55,
                color: "#A9C2D8",
                maxWidth: 460,
                textWrap: "pretty",
              }}
            >
              Portable charging stations for events, public spaces, and busy city hubs — grab, charge, go.
            </p>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10 }}>
              <div onClick={() => goTo(1)} style={primaryButton}>
                How it works
              </div>
              <div onClick={() => goTo(2)} style={secondaryButton}>
                See packages
              </div>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(3, auto)",
                gap: "clamp(18px, 2.6vw, 40px)",
                width: "100%",
                maxWidth: 470,
                paddingTop: "clamp(10px, 1.6vh, 18px)",
                borderTop: "1px solid rgba(149,234,255,0.14)",
              }}
            >
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <span
                  style={{
                    fontFamily: display,
                    fontSize: "clamp(20px, 2vw, 27px)",
                    fontWeight: 600,
                    letterSpacing: "-0.02em",
                    fontVariantNumeric: "tabular-nums",
                    opacity: rented == null ? 0.45 : 1,
                    transition: "opacity 320ms ease",
                  }}
                >
                  {formatCount(rented)}
                </span>
                <span
                  style={{
                    fontFamily: mono,
                    fontSize: 9.5,
                    letterSpacing: "0.06em",
                    textTransform: "uppercase",
                    color: "#7E9DB8",
                  }}
                >
                  Powerbanks rented
                </span>
              </div>
            </div>
          </div>

          <div
            style={{
              position: "relative",
              width: "100%",
              flex: narrow ? "none" : "0 1 auto",
              height: narrow ? "34vh" : "100%",
              minHeight: narrow ? "34vh" : 0,
              maxHeight: narrow ? "34vh" : "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <div
              style={{
                position: "relative",
                width: narrow ? "auto" : "100%",
                height: "100%",
                maxWidth: "100%",
                maxHeight: "100%",
                aspectRatio: "4 / 5",
                borderRadius: 20,
                overflow: "hidden",
                background: "#0a1c33",
              }}
            >
              <img
                src="/packages/station-premium-light.png"
                alt="Ina Wa charging station"
                style={{
                  display: "block",
                  width: "100%",
                  height: "100%",
                  objectFit: "contain",
                  padding: "clamp(16px, 3vw, 36px)",
                }}
              />
            </div>
          </div>
        </section>

        {/* How it works */}
        <section
          data-screen-label="How it works"
          style={{
            width: "100%",
            height: panel.height,
            minHeight: panel.minHeight,
            flex: "none",
            scrollSnapAlign: "start",
            overflowX: "hidden",
            overflowY: panel.overflowY,
            display: "flex",
            flexDirection: "column",
            justifyContent: panel.justify,
            gap: "clamp(20px, 4vh, 46px)",
            padding: "clamp(24px, 4vh, 56px) clamp(18px, 4vw, 56px)",
            background: "#0a1c33",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 12, maxWidth: 620 }}>
            <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "#95EAFF" }}>
              How it works
            </span>
            <h2
              style={{
                margin: 0,
                fontFamily: display,
                fontSize: "clamp(24px, 3.2vw, 44px)",
                lineHeight: 1.04,
                letterSpacing: "-0.03em",
                fontWeight: 700,
              }}
            >
              No more dead phones. No more unsafe public charging.
            </h2>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: narrow ? "1fr" : "repeat(3, 1fr)", gap: 14 }}>
            {STEPS.map((step) => (
              <div
                key={step.n}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  gap: 12,
                  padding: "clamp(20px, 3vh, 30px)",
                  borderRadius: 18,
                  background: "rgba(149,234,255,0.05)",
                  border: "1px solid rgba(149,234,255,0.14)",
                }}
              >
                <span style={{ fontFamily: mono, fontSize: 11, color: "#95EAFF" }}>{step.n}</span>
                <h3 style={{ margin: 0, fontFamily: display, fontSize: 19, fontWeight: 600, letterSpacing: "-0.015em" }}>
                  {step.title}
                </h3>
                <p style={{ margin: 0, fontSize: 14.5, lineHeight: 1.55, color: "#A9C2D8" }}>{step.body}</p>
              </div>
            ))}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              alignSelf: "flex-start",
              padding: "14px 18px",
              borderRadius: 16,
              background: "rgba(8,26,48,0.9)",
              border: "1px solid rgba(149,234,255,0.2)",
            }}
          >
            <Logo size={38} charging cut="#0a1c33" style={{ flex: "none" }} />
            <div style={{ display: "flex", flexDirection: "column", gap: 7 }}>
              <span style={{ fontSize: 14, fontWeight: 500 }}>Use it anywhere while you move around.</span>
              <div style={{ width: 132, height: 3, borderRadius: 3, background: "rgba(149,234,255,0.18)", overflow: "hidden" }}>
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: 3,
                    background: "#95EAFF",
                    transformOrigin: "left center",
                    animation: "cellFill 3.6s cubic-bezier(0.42,0,0.3,1) infinite",
                  }}
                />
              </div>
            </div>
          </div>
        </section>

        <Packages
          narrow={narrow}
          panelH={panel.height}
          panelMinH={panel.minHeight}
          flowY={panel.overflowY}
          panelJustify={panel.justify}
        />

        {/* Contact */}
        <section
          data-screen-label="Contact"
          style={{
            width: "100%",
            height: panel.height,
            minHeight: panel.minHeight,
            flex: "none",
            scrollSnapAlign: "start",
            overflowX: "hidden",
            overflowY: panel.overflowY,
            display: panel.display,
            flexDirection: "column",
            gridTemplateColumns: "1fr 1fr",
            gap: "clamp(18px, 4vw, 56px)",
            alignItems: "center",
            padding: "clamp(20px, 4vh, 56px) clamp(16px, 4vw, 56px)",
          }}
        >
          <div style={{ display: "flex", flexDirection: "column", gap: 16, maxWidth: 520 }}>
            <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "#95EAFF" }}>
              Contact
            </span>
            <h2
              style={{
                margin: 0,
                fontFamily: display,
                fontSize: "clamp(26px, 3.2vw, 44px)",
                lineHeight: 1.04,
                letterSpacing: "-0.03em",
                fontWeight: 700,
              }}
            >
              Book a station or partner with us.
            </h2>
            <p style={{ margin: 0, fontSize: 15.5, lineHeight: 1.6, color: "#A9C2D8", textWrap: "pretty" }}>
              Events, venues, and on-the-go charging across Lagos. Reach the Ina Wa team — we typically reply the same day.
            </p>
            <div style={{ display: "flex", flexDirection: "column", gap: 10, paddingTop: 4 }}>
              <a href={`tel:${PHONE}`} style={contactLink}>
                {PHONE}
              </a>
              <a href={`mailto:${EMAIL}`} style={contactLink}>
                {EMAIL}
              </a>
              <span style={{ fontSize: 14.5, color: "#7E9DB8" }}>{ADDRESS}</span>
            </div>
          </div>

          <form
            onSubmit={onContact}
            style={{ display: "flex", flexDirection: "column", gap: 14, width: "100%", maxWidth: 460 }}
          >
            {field("Name", "name")}
            {field("Phone or email", "contact")}
            {field("Message", "message", true)}
            <button
              type="submit"
              style={{
                alignSelf: "flex-start",
                padding: "14px 26px",
                border: "none",
                borderRadius: 999,
                background: "#95EAFF",
                color: "#0C2340",
                fontFamily: body,
                fontWeight: 600,
                fontSize: 15,
                cursor: "pointer",
              }}
            >
              Send
            </button>
          </form>
        </section>
      </div>

      <footer
        style={{
          flex: "none",
          margin: 0,
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "8px 20px",
          padding: "8px clamp(18px, 4vw, 56px)",
          fontFamily: mono,
          fontSize: 10,
          letterSpacing: "0.04em",
          color: "#7E9DB8",
        }}
      >
        <span>© {new Date().getFullYear()} Ina Wa</span>
        <span>{ADDRESS}</span>
      </footer>
    </div>
  );
}

const inputStyle = {
  width: "100%",
  padding: "13px 15px",
  borderRadius: 12,
  border: "1px solid rgba(149,234,255,0.2)",
  background: "rgba(149,234,255,0.05)",
  color: "#EAF4FA",
  fontFamily: body,
  fontSize: 15,
  outline: "none",
  resize: "none",
};

const primaryButton = {
  display: "inline-flex",
  alignItems: "center",
  padding: "14px 24px",
  borderRadius: 999,
  background: "#95EAFF",
  color: "#0C2340",
  fontWeight: 600,
  fontSize: 15,
  cursor: "pointer",
};

const secondaryButton = {
  display: "inline-flex",
  alignItems: "center",
  padding: "14px 24px",
  borderRadius: 999,
  border: "1px solid rgba(149,234,255,0.35)",
  color: "#EAF4FA",
  fontWeight: 500,
  fontSize: 15,
  cursor: "pointer",
};

const contactLink = {
  color: "#95EAFF",
  fontSize: 15,
  fontWeight: 500,
  textDecoration: "none",
};
