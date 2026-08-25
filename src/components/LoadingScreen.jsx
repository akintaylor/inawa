import { useEffect, useState } from "react";
import Logo from "./Logo.jsx";

const DURATION = 4600;

/** Full-screen intro: the mark charges bottom-up, then a phone flickers awake. */
export default function LoadingScreen({ onDone }) {
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => {
      setGone(true);
      onDone?.();
    }, DURATION + 100);
    return () => clearTimeout(t);
  }, [onDone]);

  if (gone) return null;

  return (
    <div
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 100,
        background: "#0C2340",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: "clamp(30px, 5vh, 54px)",
        animation: "loadCurtain 4.6s ease-in forwards",
      }}
    >
      <div
        style={{
          position: "relative",
          width: "clamp(130px, 18vw, 190px)",
          aspectRatio: "1",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div
          style={{
            position: "absolute",
            inset: "4%",
            borderRadius: "50%",
            background:
              "radial-gradient(circle, rgba(149,234,255,0.5) 0%, rgba(149,234,255,0) 70%)",
            animation: "loadGlow 4.6s ease-in-out forwards",
          }}
        />
        <Logo size="100%" charging loop={false} duration="4.6s" style={{ position: "relative" }} />
      </div>

      <div
        style={{
          position: "relative",
          width: 46,
          height: 84,
          borderRadius: 11,
          background: "#12304f",
          padding: 3,
          animation: "loadWake 4.6s ease-out forwards",
        }}
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: "100%",
            borderRadius: 9,
            background: "#050f1b",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              position: "absolute",
              inset: 0,
              background:
                "radial-gradient(circle at 50% 45%, rgba(149,234,255,0.5) 0%, rgba(149,234,255,0.12) 75%)",
              animation: "loadFlicker 4.6s steps(1,end) forwards",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: "linear-gradient(160deg, #bff2ff 0%, #7fd8f5 55%, #4fb9e4 100%)",
              animation: "loadLit 4.6s ease-out forwards",
            }}
          />
        </div>
      </div>
    </div>
  );
}
