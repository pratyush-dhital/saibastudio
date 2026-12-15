import { useEffect, useId, useRef } from "react";
import gsap from "gsap";

const BAR = {
  x: 16.0,
  y: 16.62,
  w: 20.12,
  h: 275.25,
  d: "M20.38 20.75 L20.12 287.12 L31.50 287.62 L32.00 267.50 L32.00 236.50 L32.00 159.12 L31.62 20.75 L20.38 20.75 Z",
};

const SAIBA_LETTERS = [
  {
    x: 79.38,
    y: 16.75,
    w: 134.25,
    h: 155.25,
    bottomY: 172.0,
    d: "M115.38 117.88 L96.12 117.75 L86.12 117.75 C84.83 117.75 83.51 117.24 82.50 118.25 C82.50 127.89 85.11 136.49 89.75 144.38 L94.62 150.38 L104.38 158.38 C111.64 162.01 118.75 164.03 126.38 166.75 C149.23 171.00 172.41 168.35 191.62 157.62 L200.38 150.25 L203.62 146.12 L209.00 134.75 L210.50 126.50 C210.50 119.10 209.80 112.93 207.38 106.62 L203.00 99.38 L199.75 95.62 C192.69 89.04 184.06 86.09 175.50 82.88 L159.50 79.00 L135.38 73.75 C130.05 73.16 125.54 70.47 121.50 66.88 L119.75 62.50 C119.75 59.90 120.04 58.09 120.62 55.75 L125.25 50.50 C135.52 45.14 148.41 44.67 159.75 48.12 L165.75 51.75 L169.25 55.50 L171.88 61.50 L172.62 66.25 C174.24 67.46 176.65 67.00 178.75 67.00 L189.38 67.00 L199.75 67.00 L205.88 66.50 C207.03 59.57 204.12 53.22 202.12 47.25 L198.25 41.00 L191.50 33.88 C186.20 30.02 180.66 27.64 175.12 24.62 C162.75 21.16 150.60 19.44 136.62 20.00 L125.25 21.88 L112.38 25.88 L106.88 28.75 L96.00 37.50 L91.25 43.88 L89.25 47.50 L86.75 55.75 L86.12 60.50 L86.88 70.38 L89.75 78.25 C93.52 83.10 97.80 87.31 102.38 91.38 C112.85 98.04 124.49 101.51 136.38 104.75 L155.12 109.50 C163.69 111.21 172.95 114.61 176.00 123.75 L175.88 128.25 L174.25 132.38 C171.98 134.64 170.02 136.49 167.50 138.50 C156.01 142.81 143.17 142.98 131.25 139.50 L123.00 134.75 L120.12 131.50 L117.38 126.38 L115.38 117.88 Z",
  },
  {
    x: 208.75,
    y: 19.88,
    w: 159.5,
    h: 149.75,
    bottomY: 169.62,
    d: "M268.88 23.25 L237.25 102.25 L227.50 126.38 L218.00 150.12 L211.88 166.00 L212.62 166.50 L246.88 166.12 L259.00 135.00 L315.50 134.88 L327.75 166.12 L364.75 166.12 L365.12 165.25 L363.00 160.38 L358.88 150.25 L349.62 128.38 L338.88 102.38 L320.00 56.38 L310.50 32.88 L306.12 23.00 L268.88 23.25 Z M287.38 57.62 L292.25 70.38 L299.00 88.62 L306.00 108.00 L299.25 108.62 L289.25 108.62 L275.88 108.62 L268.62 108.25 L270.00 103.88 L272.88 96.25 L278.88 80.38 L287.38 57.62 Z",
  },
  {
    x: 371.12,
    y: 19.88,
    w: 40.25,
    h: 149.62,
    bottomY: 169.5,
    d: "M374.62 23.00 L374.25 34.38 L374.25 47.75 L374.25 87.62 L374.50 166.12 L407.75 166.12 L408.12 23.50 C407.12 22.50 405.30 23.00 403.88 23.00 L395.25 23.00 L374.62 23.00 Z",
  },
  {
    x: 429.5,
    y: 19.88,
    w: 134.62,
    h: 149.62,
    bottomY: 169.5,
    d: "M433.00 23.25 L432.62 165.75 L433.50 166.38 L482.38 166.25 L519.38 165.62 L527.50 164.12 L539.12 159.88 L546.25 155.38 L551.75 150.50 C556.43 144.41 558.94 138.30 560.62 131.00 L560.75 119.25 L559.50 113.62 L557.62 109.25 L551.25 100.38 L543.75 95.12 L538.50 93.00 L532.00 91.00 C532.00 89.73 534.25 89.50 535.25 89.50 L537.12 88.62 L545.88 83.12 C551.42 77.07 553.50 71.61 555.38 64.12 L555.50 55.50 L553.62 47.50 L551.62 43.12 L546.62 36.12 C542.90 32.94 539.32 30.45 535.25 28.12 L529.25 25.88 L515.88 23.25 L487.38 23.00 L433.00 23.25 Z M468.12 138.50 C467.02 137.03 467.50 134.40 467.50 132.50 L467.50 122.00 L467.50 111.62 C467.50 109.73 467.02 107.09 468.12 105.62 L492.38 105.50 L505.62 105.50 L511.75 106.50 C514.81 107.72 517.86 108.98 520.38 111.50 L523.00 115.50 L524.25 119.25 L524.38 124.12 C523.74 128.54 521.78 131.85 518.25 134.88 C511.06 139.37 502.04 138.62 493.00 138.62 L468.12 138.50 Z M467.62 79.50 L467.62 50.00 C469.26 48.69 472.94 49.50 475.12 49.50 L487.75 49.38 L503.38 49.38 L511.75 51.25 L515.38 53.62 C518.18 56.99 519.55 59.57 520.25 63.75 L519.38 70.38 C517.76 73.07 516.09 75.18 513.50 77.25 C506.21 80.90 497.68 80.25 489.00 80.25 L475.38 80.38 C473.13 80.38 469.16 81.04 467.62 79.50 Z",
  },
  {
    x: 561.62,
    y: 19.88,
    w: 159.88,
    h: 149.62,
    bottomY: 169.5,
    d: "M621.75 23.12 L564.75 165.88 L580.12 166.25 L599.75 166.12 L612.12 134.88 L669.00 135.00 L680.75 166.00 L718.12 166.12 C718.79 165.13 717.11 162.30 716.50 161.38 L712.00 150.62 L705.25 134.25 L685.62 86.50 L669.38 46.25 L659.75 23.12 L621.75 23.12 Z M640.62 57.62 L651.38 86.25 L655.12 96.62 L657.38 102.50 L659.00 108.12 L640.38 108.62 L621.50 108.12 L640.62 57.62 Z",
  },
];

const STUDIO_LETTERS = [
  {
    offsetX: 44.65,
    d: "M97.62 258.12 L88.88 258.50 C88.38 263.00 90.57 268.42 92.62 272.12 L100.00 280.25 L104.62 283.00 L110.62 285.25 L118.00 286.62 C126.75 286.62 133.98 285.64 141.25 282.25 C144.77 279.91 147.49 277.06 150.25 273.75 L152.00 270.50 L153.62 263.00 C153.62 259.07 152.86 255.94 151.88 252.50 C150.07 248.88 146.80 245.53 143.38 243.25 C137.54 241.13 131.87 239.42 125.75 237.75 L119.38 236.38 C112.99 235.31 106.03 233.79 101.62 228.50 C100.58 226.40 100.00 224.17 100.00 221.62 L101.62 215.62 C107.50 209.30 114.32 207.62 123.00 207.62 L127.50 208.12 L136.00 211.50 L139.88 215.12 L142.38 219.62 L143.88 225.12 L152.12 225.00 L151.88 221.38 L149.12 213.50 L146.12 209.38 L142.00 205.62 C134.60 201.18 127.53 199.62 118.25 199.62 L112.50 200.38 L104.62 203.12 L97.88 207.50 L93.62 213.25 C92.55 215.94 91.38 218.20 91.38 221.38 L92.50 230.38 L95.88 235.75 C103.40 242.80 111.63 242.90 120.75 245.75 C128.83 246.83 137.99 248.76 143.38 255.50 C144.77 258.29 144.88 260.98 144.88 264.38 L142.25 270.62 L135.38 276.00 C127.59 278.08 120.69 279.31 112.50 277.12 L104.50 273.00 L102.00 270.38 L99.25 265.12 L97.62 258.12 Z",
  },
  {
    offsetX: 26.69,
    d: "M200.38 200.88 L200.38 208.25 L228.38 208.75 L229.00 221.25 L229.00 239.25 L229.00 285.12 L229.50 286.00 L237.25 285.75 L237.62 209.62 L238.38 208.62 L266.25 208.25 L266.62 205.12 C266.62 203.73 267.25 201.62 266.12 200.50 L234.50 200.50 L216.00 200.38 L200.38 200.88 Z",
  },
  {
    offsetX: 7.91,
    d: "M318.25 200.50 L317.75 201.50 L317.88 235.38 L317.88 257.12 L318.50 262.25 L321.12 270.50 L325.50 276.88 L328.75 279.88 L339.62 285.38 C344.28 286.41 348.98 286.62 354.12 286.62 L361.50 285.38 L367.38 283.25 L373.88 278.88 L380.38 270.50 L382.50 265.12 L383.62 260.12 L383.75 234.75 L383.75 213.88 L383.25 200.38 L375.62 200.62 L375.12 216.00 L375.12 239.88 C375.12 247.51 375.22 255.25 374.25 262.50 L370.25 270.62 C365.17 276.17 358.73 278.27 351.50 278.88 L342.62 277.75 L336.50 275.00 L331.38 270.38 L327.50 262.38 C326.07 255.20 325.99 246.42 326.50 238.75 L326.38 200.75 L318.25 200.50 Z",
  },
  {
    offsetX: -12.44,
    d: "M442.88 200.62 L442.50 211.00 L442.50 223.75 L442.50 239.25 L442.62 285.50 C443.88 286.76 447.32 286.00 449.12 286.00 L460.62 286.00 L479.50 285.62 L489.50 283.12 L495.38 280.12 L500.75 275.62 L505.25 270.62 L510.00 262.50 L513.12 251.38 C513.62 245.94 513.62 240.42 513.12 235.00 L509.75 223.50 L505.00 215.25 L501.50 211.38 L495.38 206.38 L487.50 202.75 L482.88 201.50 L474.75 200.38 L459.75 200.50 L442.88 200.62 Z M451.75 278.25 C450.67 277.17 451.12 274.89 451.12 273.38 L451.12 264.88 L451.12 243.50 L451.12 222.12 L451.12 213.50 C451.12 211.99 450.68 209.70 451.75 208.62 C460.87 208.12 470.42 208.63 479.25 209.12 L487.50 211.62 L492.88 215.12 L497.25 219.50 L502.50 228.88 C504.07 236.20 504.69 243.21 504.12 251.12 L500.12 262.62 L495.88 268.50 L489.12 273.88 L479.50 277.38 L472.88 278.25 L451.75 278.25 Z",
  },
  {
    offsetX: -27.55,
    d: "M568.50 200.50 L568.00 201.38 L568.12 285.38 C569.82 286.73 573.89 286.00 576.12 286.00 C577.23 284.90 576.75 282.43 576.75 280.88 L576.75 271.25 L576.75 244.62 L576.75 218.00 L576.25 200.50 L568.50 200.50 Z",
  },
  {
    offsetX: -43.15,
    d: "M668.62 199.62 L661.38 200.50 L651.62 203.88 L644.12 208.75 L637.38 215.38 L632.00 224.62 L629.50 231.62 L628.25 239.25 L628.12 245.75 L629.38 254.25 L632.25 262.62 L636.62 270.38 L644.75 278.50 L648.50 281.12 C654.19 283.71 659.73 286.03 666.25 286.62 L673.12 286.62 L679.88 285.62 L687.62 283.00 C693.25 280.19 698.09 276.03 702.50 271.12 L707.88 262.38 L710.25 255.88 L711.75 246.12 L711.12 235.38 L707.62 223.62 L702.62 215.50 L693.88 207.12 C686.23 202.34 678.27 199.62 668.62 199.62 Z M667.62 207.88 C672.59 207.88 676.93 208.31 681.25 209.75 L687.62 212.88 L695.75 220.38 C698.81 224.97 700.66 229.74 702.38 234.88 L703.25 242.12 C703.25 247.33 702.16 251.47 701.12 256.12 L698.50 262.38 L691.38 270.88 L687.50 273.75 L679.25 277.38 L669.12 278.62 L661.88 277.75 L652.50 273.62 L648.38 270.75 C643.66 265.51 640.78 260.39 638.50 254.12 L637.25 246.50 L637.75 235.50 L638.88 230.75 L642.50 223.12 L647.62 216.62 L654.62 211.50 C658.96 209.87 662.79 208.48 667.62 207.88 Z",
  },
];

/**
 * Saiba Studio brand identity opening animation (~3s).
 * Plays once when entering the viewport and settles into the exact original logo composition.
 */
export default function SaibaLogoAnimation({ className = "" }) {
  const containerRef = useRef(null);
  const hasPlayedRef = useRef(false);
  const uid = useId().replace(/:/g, "");
  const barClipId = `saiba-bar-clip-${uid}`;
  const silhouetteClipId = `saiba-silhouette-${uid}`;
  const sweepGradId = `saiba-sweep-grad-${uid}`;

  useEffect(() => {
    const stage = containerRef.current;
    if (!stage) return;

    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;

    const barClipRect = stage.querySelector(".logo-bar-clip-rect");
    const saibaClips = [...stage.querySelectorAll(".logo-saiba-clip")];
    const saibaGlyphs = [...stage.querySelectorAll(".logo-saiba-letter")];
    const studioLetters = [...stage.querySelectorAll(".logo-studio-letter")];
    const allGlyphs = [...stage.querySelectorAll(".logo-glyph")];
    const sweepBeam = stage.querySelector(".logo-sweep-beam");

    const ctx = gsap.context(() => {
      gsap.set(stage, { autoAlpha: 0 });
      gsap.set(allGlyphs, { fill: "#e4e2dc" });
      if (barClipRect) gsap.set(barClipRect, { attr: { height: 0 } });
      saibaClips.forEach((rect) =>
        gsap.set(rect, {
          attr: { y: Number(rect.dataset.bottomY), height: 0 },
        }),
      );
      gsap.set(saibaGlyphs, { y: 8 });
      studioLetters.forEach((el) =>
        gsap.set(el, {
          opacity: 0,
          x: Number(el.dataset.offsetX || 0),
        }),
      );
      if (sweepBeam) gsap.set(sweepBeam, { attr: { x: -280 } });

      const playSequence = () => {
        if (hasPlayedRef.current) return;
        hasPlayedRef.current = true;

        const tl = gsap.timeline();
        tl.to(stage, { autoAlpha: 1, duration: 0.45, ease: "power2.out" }, 0)
          .to(
            barClipRect,
            {
              attr: { height: Number(barClipRect.dataset.fullHeight) },
              duration: 0.7,
              ease: "power3.inOut",
            },
            0.32,
          )
          .to(
            saibaClips,
            {
              attr: {
                y: (_, el) => Number(el.dataset.fullY),
                height: (_, el) => Number(el.dataset.fullHeight),
              },
              duration: 0.6,
              stagger: 0.11,
              ease: "power3.out",
            },
            0.85,
          )
          .to(
            saibaGlyphs,
            {
              y: 0,
              duration: 0.6,
              stagger: 0.11,
              ease: "power3.out",
            },
            0.85,
          )
          .to(
            studioLetters,
            {
              opacity: 1,
              x: 0,
              duration: 0.86,
              ease: "power3.out",
            },
            1.62,
          )
          .to(
            sweepBeam,
            {
              attr: { x: 860 },
              duration: 0.72,
              ease: "power2.inOut",
            },
            2.26,
          )
          .to(
            allGlyphs,
            {
              fill: "#ffffff",
              duration: 0.45,
              ease: "power1.out",
            },
            2.55,
          );
      };

      const observer = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            playSequence();
            observer.disconnect();
          }
        },
        { threshold: 0.3 },
      );
      observer.observe(stage);

      return () => observer.disconnect();
    }, stage);

    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={containerRef}
      className={`saiba-logo-stage ${className}`.trim()}
      role="img"
      aria-label="Saiba Studio brand identity animation"
      style={{
        backgroundColor: "#000000",
        display: "grid",
        placeItems: "center",
        width: "100%",
        height: "100%",
        padding: "clamp(28px, 5vw, 56px)",
        overflow: "hidden",
      }}
    >
      <svg
        className="saiba-logo-svg"
        viewBox="0 0 740 308"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        style={{
          width: "100%",
          maxWidth: "560px",
          height: "auto",
          display: "block",
        }}
      >
        <defs>
          <clipPath id={barClipId}>
            <rect
              className="logo-bar-clip-rect"
              x={BAR.x}
              y={BAR.y}
              width={BAR.w}
              height={BAR.h}
              data-full-height={BAR.h}
            />
          </clipPath>
          {SAIBA_LETTERS.map((letter, idx) => (
            <clipPath key={idx} id={`${barClipId}-s-${idx}`}>
              <rect
                className="logo-saiba-clip"
                x={letter.x}
                y={letter.y}
                width={letter.w}
                height={letter.h}
                data-full-y={letter.y}
                data-bottom-y={letter.bottomY}
                data-full-height={letter.h}
              />
            </clipPath>
          ))}
          <clipPath id={silhouetteClipId}>
            <path d={BAR.d} clipRule="evenodd" />
            {SAIBA_LETTERS.map((letter, idx) => (
              <path key={`s-${idx}`} d={letter.d} clipRule="evenodd" />
            ))}
            {STUDIO_LETTERS.map((letter, idx) => (
              <path key={`st-${idx}`} d={letter.d} clipRule="evenodd" />
            ))}
          </clipPath>
          <linearGradient id={sweepGradId} x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
            <stop offset="42%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="58%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect x="0" y="0" width="740" height="308" fill="#000000" />
        <g className="logo-marks">
          <g clipPath={`url(#${barClipId})`}>
            <path
              className="logo-glyph logo-bar-path"
              fill="#ffffff"
              fillRule="evenodd"
              d={BAR.d}
            />
          </g>
          {SAIBA_LETTERS.map((letter, idx) => (
            <g key={idx} clipPath={`url(#${barClipId}-s-${idx})`}>
              <path
                className="logo-glyph logo-saiba-letter"
                fill="#ffffff"
                fillRule="evenodd"
                d={letter.d}
              />
            </g>
          ))}
          {STUDIO_LETTERS.map((letter, idx) => (
            <g
              key={idx}
              className="logo-studio-letter"
              data-offset-x={letter.offsetX}
            >
              <path
                className="logo-glyph"
                fill="#ffffff"
                fillRule="evenodd"
                d={letter.d}
              />
            </g>
          ))}
        </g>
        <g clipPath={`url(#${silhouetteClipId})`}>
          <rect
            className="logo-sweep-beam"
            x="-280"
            y="-40"
            width="220"
            height="388"
            transform="skewX(-18)"
            fill={`url(#${sweepGradId})`}
          />
        </g>
      </svg>
    </div>
  );
}
