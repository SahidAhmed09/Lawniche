/* The route drawn from the logo's maze: used by the intro, page headers and the closing band. */
export const ROUTE =
  "M 70 530 L 70 70 L 530 70 L 530 470 L 130 470 L 130 130 L 470 130 L 470 410 L 190 410 L 190 190 L 410 190 L 410 350 L 250 350 L 250 250 L 330 250";

export function Maze({ id, className, stops = ["#2565a3", "#062c51", "#129b93"], width = 18 }) {
  return (
    <svg className={className} viewBox="-30 -30 660 660" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="1" y2="0">
          <stop offset="0" stopColor={stops[0]} />
          <stop offset="0.55" stopColor={stops[1]} />
          <stop offset="1" stopColor={stops[2]} />
        </linearGradient>
      </defs>
      <g transform="rotate(45 300 300)">
        <path className="mz-path" pathLength="1" d={ROUTE} fill="none" stroke={`url(#${id})`} strokeWidth={width} strokeLinecap="square" />
      </g>
      <circle className="mz-dot" cx="300" cy="300" r="17" fill="#129b93" />
    </svg>
  );
}
