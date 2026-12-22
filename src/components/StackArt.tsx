import { useRef, useLayoutEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Plus, ArrowUpRight, X } from "lucide-react";
const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const outline =
  "M-16 -102 Q0 -110 16 -102 L172 -16 Q201 0 172 16 L16 102 Q0 110 -16 102 L-172 16 Q-201 0 -172 -16 Z";
const slab =
  "M-186.5 0L-186.5 16Q-186.5 24 -172 32 L-16 118Q0 126 16 118 L172 32Q186.5 24 186.5 16L186.5 0Z";
const layers = [
  [
    "2 orders × 80",
    "Two orders arrive together",
    "A printer and a courier each want to collect 80 credits from the same buyer.",
    "synergize-business-group#experiment",
    "Try both orders",
  ],
  [
    "100 credits",
    "Check the balance again",
    "Both orders fit individually. The second must check the balance after the first posts. I use a similar check for edited timesheets.",
    "internal-operations#experiment",
    "Compare timesheet approvals",
  ],
  [
    "1 posted · 20 left",
    "One payment goes through",
    "The printer receives 80 credits. The courier’s order stays open and the buyer keeps the remaining 20.",
    "synergize-business-group#experiment",
    "Run the transaction",
  ],
];
function Board({ i, y }: { i: number; y: number }) {
  return (
    <g transform={"translate(310 " + y + ")"}>
      <g className={"slab layer" + i}>
        <path
          d={outline}
          transform="translate(0 32)"
          filter="url(#blur10)"
          fill="#0b2b7a"
          opacity={i === 2 ? 0.34 : 0.64}
        />
        <path
          d={slab}
          fill={"url(#edge" + i + ")"}
          stroke={["#1441cc", "#9bafe2", "#101d4e"][i]}
          strokeWidth=".9"
        />
        <path
          d={outline}
          transform="translate(0 13)"
          fill="none"
          opacity=".7"
          stroke={i === 2 ? "#4e86ff" : "#f0fbff"}
          strokeWidth="1"
        />
        <path
          d={outline}
          fill={"url(#face" + i + ")"}
          stroke={i === 0 ? "#1c52fe" : i === 1 ? "#c5dcff" : "#263a8a"}
          strokeWidth="1"
        />
        <path
          d={outline}
          transform="scale(.985)"
          stroke="white"
          strokeWidth={i === 0 ? 1.7 : 1}
          opacity={i === 2 ? 0.38 : 0.64}
          fill="none"
        />
        <path
          d={outline}
          transform="scale(.925)"
          stroke={i === 1 ? "#8bb9ff" : "#c2ebff"}
          opacity={i === 2 ? 0.35 : 0.58}
          strokeWidth=".85"
          fill="none"
        />
        <g transform="matrix(1 .55 -1 .55 0 0)">
          {range(4).map((k) => (
            <g
              key={k}
              transform={"rotate(" + 90 * k + ")"}
              stroke={i === 1 ? "#699cfc" : "#bfdcff"}
              fill="none"
              strokeWidth=".78"
              opacity={i === 0 ? 0.38 : 0.85}
            >
              {range(6).map((a) => (
                <g key={a} transform={"translate(" + (-63 + a * 10) + " 0)"}>
                  <path d={"M0 84V" + (68 - a * 2) + "l-7 -7v-14"} />
                  <circle cy={45} cx="-7" r="1.65" />
                </g>
              ))}
              <path d="M9 85V70L18 61V48M18 85V74L29 63V47M28 85V77L39 66V54M39 86V79L49 69H62L68 63 V54M57 85L63 79H75L80 74" />
              <circle cx="68" cy="52" r="2.2" />
              <circle cx="74" cy="64" r="3" fill="white" />
              <circle cx="64" cy="74" r="2" />
            </g>
          ))}
          {i === 0 ? (
            <g>
              <rect
                x="-57"
                y="-57"
                width="114"
                height="114"
                rx="20"
                stroke="#91baff"
                opacity=".52"
                fill="url(#chip)"
              />
              {[6, 4, 2, 0].map((t) => (
                <path
                  key={t}
                  d="M-51 0l23 -22 M-51 0l23 22M51 0L28 -22M51 0L28 22M10 -34L-10 34"
                  transform={
                    "rotate(-38) translate(" + t / 2 + " " + t / 2 + ")"
                  }
                  stroke={t === 0 ? "white" : "#8bbcff"}
                  strokeLinecap="round"
                  strokeWidth="9"
                  fill="none"
                />
              ))}
            </g>
          ) : (
            <rect
              x="-56"
              y="-56"
              width="112"
              height="112"
              rx="12"
              fill="#3567f2"
              opacity=".34"
            />
          )}
        </g>
        <g transform="matrix(1 .55 0 1 -153 35)">
          {range(i === 2 ? 24 : 10).map((a) => (
            <rect
              key={a}
              x={a * 3.7}
              y="0"
              width="1.65"
              height="7"
              rx=".8"
              fill={i === 1 ? "#497bff" : "#07194f"}
              opacity=".66"
            />
          ))}
        </g>
        <g transform="matrix(1 -.55 0 1 55 78)">
          {range(3).map((a) => (
            <circle
              key={a}
              cx={a * 10}
              cy="0"
              r="2.7"
              fill={a === 0 ? "#4affe0" : "#bdebff"}
              stroke="#e6f3ff"
              strokeWidth=".6"
            />
          ))}
          <rect
            x="42"
            y="-3"
            width="49"
            height="6"
            rx="3"
            fill="#152b7f"
            opacity=".64"
          />
          <rect
            x="44"
            y="-1.6"
            width="43"
            height="2.8"
            rx="1.4"
            fill="#82d9ff"
          />
        </g>
      </g>
    </g>
  );
}
export function StackArt() {
  const [active, set] = useState(-1);
  const [hover, over] = useState(-1);
  const focus = hover < 0 ? active : hover;
  const tip = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const close = () => {
    set(-1);
    trigger.current?.focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    if (active < 0 || !tip.current) return;
    tip.current.focus({ preventScroll: true });
    tip.current.scrollIntoView?.({ block: "nearest", behavior: "instant" });
  }, [active]);

  return (
    <figure className="creditRace">
    <div
      className="machine"
      data-focus={focus}
      onKeyDown={e => {
        if (e.key === "Escape" && active >= 0) close();
      }}
    >
      <svg className="boards" viewBox="0 0 620 500" aria-hidden>
        <defs>
          <filter id="blur10" x="-60%" y="-80%" width="220%" height="260%">
            <feGaussianBlur stdDeviation="16" />
          </filter>
          <radialGradient id="fade10">
            <stop offset="0.2" stopColor="white" />
            <stop offset="1" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="fog10">
            <ellipse cx="310" cy="254" rx="330" ry="268" fill="url(#fade10)" />
          </mask>
          <pattern
            id="grid10"
            width="54"
            height="30"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 0L54 30M54 0L0 30"
              stroke="#6095eb"
              strokeWidth=".72"
              opacity=".55"
            />
            <circle cx="27" cy="15" r="1.35" fill="#719ffb" />
          </pattern>
          {[
            ["#5a9cff", "#235cff", "#173ddb"],
            ["#fdffff", "#a0c5ff", "#f5fcff"],
            ["#344687", "#111d4e", "#233771"],
          ].map((cols, i) => (
            <linearGradient
              key={i}
              id={"face" + i}
              x1="0%"
              y1="0%"
              x2="43%"
              y2="105%"
            >
              {cols.map((c, a) => (
                <stop key={a} offset={a / 2} stopColor={c} />
              ))}
            </linearGradient>
          ))}
          {[
            ["#1844bd", "#4c8aff", "#153cc3", "#3764f8", "#182fb6"],
            ["#92b3f8", "#d1ecff", "#5e8af6", "#f6ffff", "#abc5f9"],
            ["#0d1746", "#243a82", "#040d27", "#2f50a9", "#152252"],
          ].map((cols, i) => (
            <linearGradient key={i} id={"edge" + i}>
              {cols.map((c, a) => (
                <stop key={a} offset={a / 4} stopColor={c} />
              ))}
            </linearGradient>
          ))}
          <linearGradient id="chip" x2="0" y2="1">
            <stop stopColor="#0b28ad" />
            <stop offset="1" stopColor="#4589ff" />
          </linearGradient>
        </defs>
        <g mask="url(#fog10)">
          <rect width="620" height="500" fill="url(#grid10)" />
        </g>
        <g
          stroke="#6987de"
          strokeDasharray="4 6"
          strokeWidth="1.2"
          fill="none"
          opacity=".68"
        >
          <path d="M310 20V472M103 140V353L310 469L517 353V140L310 25Z" />
          <path d="M103 353L310 236L517 353M310 469V256L103 140M310 256L517 140" />
        </g>
        {[
          [103, 140],
          [310, 25],
          [517, 353],
          [310, 469],
          [103, 353],
          [517, 140],
        ].map(([x, y]) => (
          <circle
            key={x + "-" + y}
            cx={x}
            cy={y}
            r="3.1"
            fill="var(--panel)"
            stroke="#648eff"
            strokeWidth="1.5"
          />
        ))}
        <Board i={2} y={345} />
        <Board i={1} y={245} />
        <Board i={0} y={145} />
        {["M409 121l51 -45h48", "M185 252l-40 -46H82", "M414 364l64 45h45"].map(
          (d, i) => (
            <g key={i} className={"signal signal" + i}>
              <path d={d} fill="none" stroke="var(--blue)" strokeWidth="1.3" />
              <circle
                cx={[409, 185, 414][i]}
                cy={[121, 252, 364][i]}
                r="6"
                fill="#2863fa"
                stroke="white"
                strokeWidth="2.6"
              />
            </g>
          ),
        )}
      </svg>
      {layers.map(([name], i) => (
        <button
          className={"call10 call" + i}
          key={name}
          onMouseEnter={() => over(i)}
          onMouseLeave={() => over(-1)}
          onClick={event => {
            trigger.current = event.currentTarget;
            set(i === active ? -1 : i);
          }}
          aria-expanded={active === i}
        >
          <span>
            <Plus />
            {name}
          </span>
        </button>
      ))}
      {active >= 0 && (
        <div ref={tip} className="stackTip" role="region" tabIndex={-1} aria-label={layers[active][1]}>
          <button aria-label="Close explanation" onClick={close}>
            <X />
          </button>
          <strong>{layers[active][1]}</strong>
          <p>{layers[active][2]}</p>
          <Link to={"/projects/" + layers[active][3]}>
            {layers[active][4]} <ArrowUpRight />
          </Link>
        </div>
      )}
    </div>
    <figcaption>
      <Link to="/projects/synergize-business-group#experiment">
        Try the Synergize credit race <ArrowUpRight aria-hidden />
      </Link>
    </figcaption>
    </figure>
  );
}
