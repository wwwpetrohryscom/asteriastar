import type { CSSProperties } from "react";

/** Shared by the header, footer and generated icons. Scope SVG paints per instance. */
export function Emblem({
  size = 64,
  id = "asteriastar",
  title,
  tile = true,
  className,
  style,
}: {
  size?: number;
  id?: string;
  title?: string;
  tile?: boolean;
  className?: string;
  style?: CSSProperties;
}) {
  const labelled = Boolean(title);
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 512 512"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      style={style}
      role={labelled ? "img" : undefined}
      aria-label={labelled ? title : undefined}
      aria-hidden={labelled ? undefined : true}
      focusable="false"
    >
      {labelled ? <title>{title}</title> : null}
      <defs>
        <radialGradient id={`${id}-sky`}>
          <stop stopColor="#fa3009" />
          <stop offset=".37" stopColor="#ba0000" />
          <stop offset=".69" stopColor="#520309" />
          <stop offset="1" stopColor="#160612" />
        </radialGradient>
        <radialGradient id={`${id}-light`}>
          <stop offset=".16" stopColor="#fff" />
          <stop offset=".26" stopColor="#fff9d8" />
          <stop offset=".37" stopColor="#ffba53" stopOpacity=".84" />
          <stop offset=".6" stopColor="#ff5000" stopOpacity=".52" />
          <stop offset="1" stopColor="#ff0000" stopOpacity="0" />
        </radialGradient>
      </defs>
      <g transform="translate(256 256)">
        {tile && <circle r="256" fill={`url(#${id}-sky)`} />}
        <g fill="#fff" opacity=".8">
          <circle cx="-128" cy="-131" r="4" />
          <circle cx="92" cy="-162" r="2" />
          <circle cx="153" cy="-105" r="5" />
          <circle cx="167" cy="72" r="2" />
          <circle cx="105" cy="168" r="3" />
          <circle cx="-143" cy="117" r="4" />
          <circle cx="-174" cy="94" r="2" />
        </g>
        <circle r="212" fill={`url(#${id}-light)`} />
        {/* Taper the diffraction spikes into the stellar core. */}
        <g transform="rotate(12)" fill="#fff">
          <path fill="#fff1bc" opacity=".8" d="M-121 -121 C0 -14 0 -14 121 -121 C14 0 14 0 121 121 C0 14 0 14 -121 121 C-14 0 -14 0 -121 -121" />
          <path d="M0 -237 C12 -14 12 -14 211 0 C12 14 12 14 0 237 C-12 14 -12 14 -211 0 C-12 -14 -12 -14 0 -237" />
        </g>
      </g>
    </svg>
  );
}
