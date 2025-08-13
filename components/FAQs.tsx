export function FAQs() {
  const faqs = [
    { q: "Is this for before or after the product exists?", a: "After. We package a working MVP/product into a capsule. No prod data needed." },
    { q: "Does it run offline?", a: "Yes. Docker compose runs the Capsule without internet. We also deploy to Vercel for a link." },
    { q: "What counts as success?", a: "PASS 20/20 checks on three clean environments (Vercel, Docker desktop, Codespaces) and a ≤10-minute cold boot." },
    { q: "Why not do it in-house?", a: "It’s non-feature engineering (synthetic data, self-healing, verifier, cross-env QA). Teams skip it until a demo fails." }
  ];
  return (
    <div className="grid-2">
      {faqs.map((f, i) => (
        <div key={i} className="card">
          <h4 className="font-semibold">{f.q}</h4>
          <p className="text-slate-700 mt-2">{f.a}</p>
        </div>
      ))}
    </div>
  );
}
