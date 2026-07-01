/** Organic SVG curve divider — alternates direction */
export default function SectionDivider({ flip = false }: { flip?: boolean }) {
  return (
    <div
      className="w-full overflow-hidden leading-none"
      style={{ transform: flip ? 'scaleX(-1)' : 'none', marginBottom: '-1px' }}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 1440 40"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        className="w-full"
        style={{ height: 40 }}
      >
        <path
          d="M0,20 C240,40 480,0 720,20 C960,40 1200,0 1440,20 L1440,40 L0,40 Z"
          fill="rgba(100,255,218,0.04)"
        />
        <path
          d="M0,30 C360,10 720,40 1080,20 C1260,12 1380,28 1440,30"
          fill="none"
          stroke="rgba(100,255,218,0.08)"
          strokeWidth="1"
        />
      </svg>
    </div>
  );
}
