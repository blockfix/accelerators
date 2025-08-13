export default function Privacy() {
  return (
    <main className="container py-12">
      <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight">Privacy Policy</h1>
      <p className="mt-4 text-slate-700">
        AC Capsule uses synthetic data and never requires production access. We store project materials in restricted folders
        and delete them ~30 days after delivery unless asked earlier. We process only business-contact information to respond
        to your requests. We do not sell personal data.
      </p>
      <h2 className="text-2xl font-semibold mt-8">Data We Handle</h2>
      <ul className="mt-2 list-disc pl-6 text-slate-700">
        <li>Non-sensitive product assets you provide</li>
        <li>Synthetic datasets we fabricate</li>
        <li>Verifier logs and run reports</li>
      </ul>
      <h2 className="text-2xl font-semibold mt-8">Your Rights</h2>
      <p className="text-slate-700">Access, correction, deletion. Contact privacy@accelerators.club.</p>
    </main>
  );
}
