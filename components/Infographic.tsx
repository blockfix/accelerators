export function Infographic() {
  // Simple inline SVG "flow" graphic
  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-4">How AC Capsule Works</h3>
      <div className="grid-2 items-start">
        <svg viewBox="0 0 800 220" className="w-full h-auto" aria-hidden="true">
          <defs>
            <linearGradient id="g1" x1="0" x2="1">
              <stop offset="0%" stopColor="#2563EB" stopOpacity="0.15" />
              <stop offset="100%" stopColor="#2563EB" stopOpacity="0.35" />
            </linearGradient>
            <marker id="arrow" markerWidth="10" markerHeight="8" refX="9" refY="4" orient="auto">
              <path d="M0,0 L10,4 L0,8 z" fill="#0F172A" />
            </marker>
          </defs>
          <g>
            <rect x="20" y="40" rx="14" width="160" height="80" fill="url(#g1)" stroke="#2563EB" />
            <text x="100" y="85" textAnchor="middle" fontSize="14" fill="#0F172A">Your Product</text>

            <rect x="220" y="40" rx="14" width="160" height="80" fill="url(#g1)" stroke="#2563EB" />
            <text x="300" y="75" textAnchor="middle" fontSize="14" fill="#0F172A">Synthetic Data</text>
            <text x="300" y="95" textAnchor="middle" fontSize="12" fill="#0F172A">+ Guided Script</text>

            <rect x="420" y="40" rx="14" width="160" height="80" fill="url(#g1)" stroke="#2563EB" />
            <text x="500" y="65" textAnchor="middle" fontSize="14" fill="#0F172A">AC Capsule</text>
            <text x="500" y="85" textAnchor="middle" fontSize="12" fill="#0F172A">Self-heal + Kill-switch</text>

            <rect x="620" y="20" rx="14" width="160" height="50" fill="url(#g1)" stroke="#2563EB" />
            <text x="700" y="50" textAnchor="middle" fontSize="12" fill="#0F172A">Verifier (20 checks)</text>

            <rect x="620" y="95" rx="14" width="160" height="35" fill="url(#g1)" stroke="#2563EB" />
            <text x="700" y="118" textAnchor="middle" fontSize="12" fill="#0F172A">Vercel</text>

            <rect x="620" y="140" rx="14" width="160" height="35" fill="url(#g1)" stroke="#2563EB" />
            <text x="700" y="163" textAnchor="middle" fontSize="12" fill="#0F172A">Docker (offline)</text>

            <rect x="620" y="185" rx="14" width="160" height="35" fill="url(#g1)" stroke="#2563EB" />
            <text x="700" y="208" textAnchor="middle" fontSize="12" fill="#0F172A">Codespaces</text>
          </g>
          <g stroke="#0F172A" strokeWidth="2" fill="none" markerEnd="url(#arrow)">
            <line x1="180" y1="80" x2="220" y2="80" />
            <line x1="380" y1="80" x2="420" y2="80" />
            <line x1="580" y1="80" x2="620" y2="45" />
            <line x1="580" y1="80" x2="620" y2="112" />
            <line x1="580" y1="80" x2="620" y2="152" />
            <line x1="580" y1="80" x2="620" y2="197" />
          </g>
        </svg>

        <ul className="text-slate-700 space-y-2">
          <li>• Extract your <strong>front-door flow</strong> (no prod access).</li>
          <li>• Fabricate <strong>realistic synthetic data</strong> + <strong>7-minute guided script</strong>.</li>
          <li>• Build a <strong>portable capsule</strong> with <strong>self-heal</strong> and <strong>kill-switch</strong>.</li>
          <li>• Run a <strong>20-check verifier</strong> → PASS log.</li>
          <li>• Ship to <strong>Vercel</strong> (cloud) and <strong>Docker</strong> (offline). Codespaces backup.</li>
        </ul>
      </div>
    </div>
  );
}
