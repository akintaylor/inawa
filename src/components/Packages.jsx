import { useCallback, useEffect, useRef, useState } from "react";

const CYCLE_MS = 3200;

const PACKAGES = [
  {
    id: "lite",
    image: "/packages/station-lite-light.png",
    alt: "Ina Wa Lite mini station",
    eyebrow: "From ₦2,500 / 30 min",
    name: "Hourly rental",
    detail: "Affordable powerbank rentals with extended or permanent keep options.",
  },
  {
    id: "plus",
    image: "/packages/station-plus-light.png",
    alt: "Ina Wa Plus counter station",
    eyebrow: "Events & outdoors",
    name: "Mobile station",
    detail: "On-the-go charging for festivals, parties, markets, and outdoor gatherings.",
  },
  {
    id: "premium",
    image: "/packages/station-premium-light.png",
    alt: "Ina Wa Premium branded bar station",
    eyebrow: "Clubs & venues",
    name: "Venue partnership",
    detail: "Fixed branded stations for clubs, hospitality, and high-footfall hubs.",
  },
];

const mono = "'Martian Mono', ui-monospace, monospace";
const display = "'Bricolage Grotesque', Helvetica, sans-serif";

const arrowStyle = {
  display: "flex",
  alignItems: "center",
  justifyContent: "center",
  width: 42,
  height: 42,
  borderRadius: "50%",
  border: "1px solid rgba(149,234,255,0.3)",
  color: "#EAF4FA",
  fontSize: 15,
  cursor: "pointer",
  userSelect: "none",
};

/** Three station cards; the highlight cycles automatically. */
export default function Packages({ narrow, panelH, panelMinH, flowY, panelJustify }) {
  const [active, setActive] = useState(0);
  const timer = useRef(null);

  const restart = useCallback(() => {
    clearInterval(timer.current);
    timer.current = setInterval(() => setActive((p) => (p + 1) % PACKAGES.length), CYCLE_MS);
  }, []);

  const select = useCallback(
    (n) => {
      setActive((n + PACKAGES.length) % PACKAGES.length);
      restart();
    },
    [restart]
  );

  useEffect(() => {
    restart();
    const onKey = (e) => {
      if (e.key === "ArrowRight") select(active + 1);
      if (e.key === "ArrowLeft") select(active - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => {
      clearInterval(timer.current);
      window.removeEventListener("keydown", onKey);
    };
  }, [active, restart, select]);

  return (
    <section
      data-screen-label="Packages"
      style={{
        width: "100%",
        height: panelH,
        minHeight: panelMinH,
        flex: "none",
        scrollSnapAlign: "start",
        overflowX: "hidden",
        overflowY: flowY,
        display: "flex",
        flexDirection: "column",
        justifyContent: panelJustify,
        gap: "clamp(16px, 3vh, 34px)",
        padding: "clamp(20px, 3.4vh, 46px) clamp(18px, 4vw, 56px)",
        background: "#0a1c33",
      }}
    >
      <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", gap: 24 }}>
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: "0.08em", textTransform: "uppercase", color: "#95EAFF" }}>
            Packages
          </span>
          <h2
            style={{
              margin: 0,
              fontFamily: display,
              fontSize: "clamp(23px, 3vw, 42px)",
              lineHeight: 1.04,
              letterSpacing: "-0.03em",
              fontWeight: 700,
            }}
          >
            Stations built for Lagos nights.
          </h2>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, flex: "none" }}>
          <div onClick={() => select(active - 1)} style={arrowStyle}>&#8592;</div>
          <div onClick={() => select(active + 1)} style={arrowStyle}>&#8594;</div>
        </div>
      </div>

      <div style={{ position: "relative", flex: 1, minHeight: 0, paddingTop: 10 }}>
        <div
          style={{
            display: "flex",
            flexDirection: narrow ? "column" : "row",
            height: narrow ? "auto" : "100%",
            gap: 16,
          }}
        >
          {PACKAGES.map((p, n) => {
            const on = n === active;
            const hidden = narrow && !on;
            return (
              <div
                key={p.id}
                style={{
                  flex: "1 1 0",
                  minWidth: 0,
                  minHeight: narrow ? "46vh" : 0,
                  gridTemplateRows: "1fr auto",
                  gap: 18,
                  padding: "clamp(16px, 2.4vh, 26px)",
                  borderRadius: 20,
                  border: `1px solid ${on ? "rgba(149,234,255,0.6)" : "rgba(149,234,255,0.14)"}`,
                  background: on ? "rgba(149,234,255,0.11)" : "rgba(149,234,255,0.04)",
                  opacity: on ? 1 : 0.42,
                  transform: on ? "translateY(-8px)" : "translateY(0)",
                  display: hidden ? "none" : "grid",
                  transition:
                    "border-color 420ms ease, opacity 420ms ease, background 420ms ease, transform 420ms cubic-bezier(0.3,1.2,0.4,1)",
                }}
              >
                <div style={{ minHeight: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <img
                    src={p.image}
                    alt={p.alt}
                    style={{ display: "block", maxWidth: "100%", maxHeight: "100%", objectFit: "contain" }}
                  />
                </div>
                <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
                  <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: "0.08em", textTransform: "uppercase", color: "#95EAFF" }}>
                    {p.eyebrow}
                  </span>
                  <h3 style={{ margin: 0, fontFamily: display, fontSize: 22, fontWeight: 700, letterSpacing: "-0.02em" }}>
                    {p.name}
                  </h3>
                  <span style={{ fontSize: 14, color: "#A9C2D8" }}>{p.detail}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
        {PACKAGES.map((p, n) => (
          <span
            key={p.id}
            onClick={() => select(n)}
            style={{
              width: 30,
              height: 3,
              borderRadius: 3,
              background: "#95EAFF",
              cursor: "pointer",
              opacity: n === active ? 1 : 0.42,
              transition: "opacity 260ms ease",
            }}
          />
        ))}
      </div>
    </section>
  );
}
