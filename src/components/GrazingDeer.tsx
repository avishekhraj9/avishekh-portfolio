// Local coordinates put the shoulder at (72,32) and the grass at y=103.
// The yearling shares the same joints, with a smaller stride and its own timing.
function Deer({ yearling = false }: { yearling?: boolean }) {
  return (
    <g className={yearling ? 'yearling' : 'doe'}
      transform={yearling ? 'translate(155 13) scale(.81)' : 'translate(145 0) scale(-1 1)'}>
      <ellipse cx="55" cy="102" rx="67" ry="4" fill="url(#meadow-shadow)" />
      <path fill="#412818" d="M30 37L41 64 24 99 20 103H29L29 98 46 65 45 39ZM59 38L67 66 55 99 51 103H60L61 97 74 65 71 38Z" />
      <path fill="url(#deer-coat)" d="M11 23Q17 9 36 14C53 18 62 15 73 20Q88 25 80 45Q75 58 48 49L32 46Q21 56 11 43Q6 34 11 23Z" />
      <path fill="#ffe4b3" d="M15 18Q5 24 7 36L2 31Q3 43 14 43Q10 31 15 18Z" />
      <path fill="#f6c388" d="M32 45Q52 49 68 50Q58 55 32 47Z" />
      <path fill="url(#deer-leg)" d="M12 32Q10 46 19 52L12 68 17 98 14 103H23L20 96 17 69 33 46 33 31ZM68 35L74 67 80 99 78 103H87L83 97 80 68 81 38Z" />
      <path fill="#261b14" d="M17 98L14 103H23L20 98ZM80 98L78 103H87L83 98Z" />
      <g className="deer-neck">
        <path fill="url(#deer-leg)" d="M68 19C90 20 95 48 107 71L96 77C84 54 69 54 64 41Z" />
        <path fill="#f6c185" d="M76 21Q90 24 107 71L103 68Q88 29 76 21Z" />
        <g className="deer-head">
          <path fill="#66391f" d="M101 74Q100 58 108 52Q112 66 101 74Z" />
          <path className="deer-jaw" fill="#e9b87f" d="M96 81Q97 96 117 102L118 98 107 82Z" />
          <path fill="url(#deer-coat)" d="M95 69Q107 63 113 78L123 99 117 103 106 92Q91 89 95 69Z" />
          <path fill="#b77240" stroke="#efb974" strokeWidth="1.5" d="M99 75Q86 75 81 61Q96 61 99 75Z" />
          <circle cx="107" cy="80" r="2.5" fill="#1b1411" />
          <ellipse cx="120" cy="100" rx="4.5" ry="3.5" fill="#211915" />
        </g>
      </g>
    </g>
  );
}

export default function GrazingDeer() {
  return (
    <svg className="grazing-deer" viewBox="0 0 285 110" aria-hidden="true">
      <defs>
        <linearGradient id="deer-coat" x2="0" y2="1">
          <stop stopColor="#ffcd86" /><stop offset=".18" stopColor="#c87a39" />
          <stop offset=".68" stopColor="#894622" /><stop offset="1" stopColor="#4b2d1c" />
        </linearGradient>
        <linearGradient id="deer-leg" x2="0" y2="1">
          <stop stopColor="#a55b2c" /><stop offset="1" stopColor="#3e2518" />
        </linearGradient>
        <radialGradient id="meadow-shadow">
          <stop stopColor="#171609" stopOpacity=".8" /><stop offset="1" stopOpacity="0" />
        </radialGradient>
      </defs>
      <Deer />
      <Deer yearling />
    </svg>
  );
}
