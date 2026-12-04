export function AuroraBackground() {
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-20 overflow-hidden">
      <div className="radar-grid absolute inset-0" />
      <span className="aurora-blob aurora-blob--cyan" />
      <span className="aurora-blob aurora-blob--violet" />
      <span className="aurora-blob aurora-blob--sun" />
    </div>
  );
}
