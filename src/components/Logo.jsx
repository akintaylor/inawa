const P1 =
  "M160.135 186.151C164.305 186.976 166.738 191.315 165.246 195.262L164.896 196.192C163.887 198.863 161.309 200.638 158.429 200.638H153.084C148.234 200.638 143.73 199.067 140.014 196.391C134.03 192.798 130 186.051 130 178.311C130 178.02 130.008 177.733 130.016 177.442C130.016 177.406 130.016 177.37 130.016 177.334C130.004 177.047 130 176.76 130 176.465H130.08C130.969 165.822 139.503 157.472 149.903 157.472C150.728 157.472 151.432 156.906 151.617 156.109C154.07 145.358 163.304 137.363 174.323 137.363C174.355 137.363 174.391 137.363 174.424 137.363C178.988 137.383 181.667 142.487 179.137 146.256L157.154 179.033C155.313 181.781 156.869 185.501 160.135 186.151Z";
const P2 =
  "M218.948 178.04C218.936 178.144 218.944 178.252 218.948 178.359C218.98 178.838 219 179.32 219 179.807C219 191.315 210.088 200.642 199.097 200.642C198.687 200.642 198.276 200.626 197.87 200.598C197.665 200.586 197.46 200.582 197.251 200.598C196.808 200.626 196.362 200.646 195.916 200.646H191.95C187.703 200.646 185.696 195.446 188.862 192.639L193.233 188.759C196.072 186.235 194.79 181.581 191.053 180.839C187.723 180.178 186.219 176.306 188.246 173.602L194.645 165.057C194.693 164.993 194.769 164.885 194.814 164.817C194.995 164.55 195.521 163.829 196.145 162.975C197.898 160.591 201.164 159.849 203.774 161.265C209.256 164.235 217.725 169.83 218.747 176.477C218.747 176.477 219 177.566 218.948 178.048V178.04Z";
const CUT1 =
  "M167.104 200.638H182.588C185.013 200.638 186.159 203.022 184.353 204.31L161.052 220.926C158.992 222.394 155.839 220.679 156.813 218.622L164.631 202.005C165.017 201.184 166.006 200.638 167.108 200.638H167.104Z";
const CUT2 =
  "M201.071 151.372L190.257 143.899C187.204 141.79 186.396 137.654 188.435 134.568L191.395 130.086C193.518 126.868 197.902 126.027 201.083 128.228L211.845 135.661C214.87 137.75 215.694 141.837 213.715 144.92L210.812 149.442C208.712 152.711 204.285 153.593 201.075 151.372H201.071Z";

let uid = 0;

/**
 * The Ina Wa mark.
 *
 * @param {number|string} size      rendered width/height
 * @param {boolean}       charging  animate the bottom-up battery fill
 * @param {string}        color     mark colour when not charging
 * @param {string}        dim       unfilled colour while charging
 * @param {string}        cut       colour of the two counter shapes (match the backdrop)
 * @param {string}        duration  fill animation duration
 * @param {boolean}       loop      repeat the fill (false = play once and hold)
 */
export default function Logo({
  size = 32,
  charging = false,
  color = "#95EAFF",
  dim = "#1d4468",
  cut = "#0C2340",
  duration = "3.6s",
  loop = true,
  style,
}) {
  const clipId = `inawa-clip-${(uid += 1)}`;
  const fill = charging ? dim : color;

  return (
    <svg
      width={size}
      height={size}
      viewBox="124 121 101 107"
      fill="none"
      style={{ display: "block", ...style }}
    >
      {charging && (
        <clipPath id={clipId}>
          <path d={P1} />
          <path d={P2} />
        </clipPath>
      )}
      <path d={P1} fill={fill} />
      <path d={P2} fill={fill} />
      {charging && (
        <g clipPath={`url(#${clipId})`}>
          <g
            style={{
              animation: `${loop ? "chargeRise" : "loadRise"} ${duration} cubic-bezier(0.42,0,0.3,1) ${
                loop ? "infinite" : "forwards"
              }`,
            }}
          >
            <rect x="120" y="225" width="120" height="120" fill={color} />
            <rect x="120" y="221.5" width="120" height="3.5" fill="#eaf9ff" />
          </g>
        </g>
      )}
      <path d={CUT1} fill={cut} />
      <path d={CUT2} fill={cut} />
    </svg>
  );
}
