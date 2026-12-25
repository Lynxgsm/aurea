import { useId } from "react";

const RAYS = Array.from({ length: 8 }, (_, index) => ({ angle: index * 45, long: index % 2 === 0 }));
const STARS = [
  { x: 17.6, y: 6.2, size: 1.25 },
  { x: 21, y: 11.6, size: 0.75 },
  { x: 13.6, y: 2.6, size: 0.6 },
];

/** One drawing for both states, so that the sun turns into the moon instead of being swapped for it. */
export function SunMoon({ moon }: { moon: boolean }) {
  const mask = useId();

  return (
    <svg aria-hidden viewBox="0 0 24 24" data-moon={moon} className="sun-moon size-full overflow-visible">
      <mask id={mask}>
        <rect width="24" height="24" fill="white" />
        <circle className="shadow" cx="16.6" cy="7.8" r="7.4" />
        <g className="craters">
          <circle cx="7.4" cy="11.4" r="1.3" />
          <circle cx="10.6" cy="16.6" r="1.7" />
          <circle cx="6.6" cy="15.6" r="0.7" />
        </g>
      </mask>
      <g className="rays">
        {RAYS.map(({ angle, long }, index) => (
          <g key={angle} transform={`rotate(${angle} 12 12)`}>
            <path
              className="ray"
              d={long ? "M12 0.4L13.1 4.6H10.9Z" : "M12 2.2L12.8 4.8H11.2Z"}
              style={{ transitionDelay: `${150 + index * 45}ms` }}
            />
          </g>
        ))}
      </g>
      <g mask={`url(#${mask})`}>
        <circle className="disc" cx="12" cy="12" r="9" />
      </g>
      {STARS.map(({ x, y, size }, index) => (
        <g key={x} transform={`translate(${x} ${y}) scale(${size})`}>
          <path
            className="star"
            d="M0-2.6Q.35-.35 2.6 0Q.35.35 0 2.6Q-.35.35-2.6 0Q-.35-.35 0-2.6Z"
            style={{ transitionDelay: moon ? `${600 + index * 130}ms` : "0ms" }}
          />
        </g>
      ))}
    </svg>
  );
}
