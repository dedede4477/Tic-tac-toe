export default function Cross() {
  return (
    <svg
      width="100%"
      height="100%"
      viewBox="-50 -50 100 100"
      className="fill-none stroke-sky-400 stroke-12"
    >
      <line x1="-40" y1="-40" x2="40" y2="40" />
      <line x1="40" y1="-40" x2="-40" y2="40" />
    </svg>
  );
}