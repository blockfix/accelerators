export default function Terms() {
  return (
    <main className="container py-12">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Terms of Service</h1>
      <p className="mt-4 text-slate-700">
        Delivery in 10–14 business days per selected tier. Acceptance: Capsule boots on three clean environments (Vercel,
        Docker desktop, Codespaces) and passes the agreed 20 checks (≤10-minute cold boot, zero blocker bugs). Milestone
        billing: 50% start, 30% Day 7, 20% on delivery. No production data or credentials required.
      </p>
      <ul className="mt-4 list-disc pl-6 text-slate-700">
        <li>We provide synthetic data and a guided script.</li>
        <li>If SLA is not met, we rework free and offer a partial refund per tier policy.</li>
        <li>No legal or investment advice is provided.</li>
      </ul>
      <p className="mt-6 text-slate-700">legal@accelerators.club</p>
    </main>
  );
}
