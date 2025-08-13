export function Testimonials() {
  const items = [
    { name: "Seed B2B (Anon)", quote: "Reviewer finished the tour in 6 minutes on hotel Wi-Fi. No flakes." },
    { name: "DevTools (Anon)", quote: "PASS 20/20 logs calmed the accelerator panel. Totally worth it." }
  ];
  return (
    <div className="grid-2">
      {items.map((t, i) => (
        <div key={i} className="card">
          <p className="italic">“{t.quote}”</p>
          <p className="mt-3 font-medium text-slate-700">— {t.name}</p>
        </div>
      ))}
    </div>
  );
}
