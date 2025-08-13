export function Feature({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="card">
      <h3 className="text-xl font-semibold mb-2">{title}</h3>
      <div className="text-slate-700">{children}</div>
    </div>
  );
}
