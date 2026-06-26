export default function FogBackground() {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
      aria-hidden="true"
    >
      <div className="fog-orb-1" />
      <div className="fog-orb-2" />
    </div>
  );
}
