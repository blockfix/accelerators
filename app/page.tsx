import Brand from '@/components/Brand';
import { CTA } from '@/components/CTA';
import { Feature } from '@/components/Feature';
import { Infographic } from '@/components/Infographic';
import { FAQs } from '@/components/FAQs';
import { Testimonials } from '@/components/Testimonials';

export default function Page() {
  return (
    <main>
      {/* Hero */}
      <section className="container py-12 sm:py-16">
        <div className="flex items-center justify-between">
          <Brand />
          <nav className="hidden sm:flex gap-6 text-slate-700">
            <a href="#features" className="hover:text-brand-blue">Features</a>
            <a href="#pricing" className="hover:text-brand-blue">Pricing</a>
            <a href="#book" className="hover:text-brand-blue">Contact</a>
          </nav>
        </div>

        <div className="mt-10 glass rounded-3xl p-8 sm:p-10">
          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight">
            A portable, crash-proof <span className="text-brand-blue">demo capsule</span>.
          </h1>
          <p className="mt-4 text-lg text-slate-700">
            Prove your product works in 2 clicks—online (Vercel) or offline (Docker)—with synthetic data,
            a 7-minute guided script, and a 20-check verifier.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <CTA />
            <a href="#pricing" className="inline-flex items-center rounded-xl px-5 py-3 font-medium border border-slate-300 bg-white/60 hover:bg-white/80 transition">
              See pricing
            </a>
            <span className="ml-auto hidden sm:inline-flex items-center gap-2 text-sm text-slate-600">
              <span className="kbd">⌘</span><span>+ K to replay script (in capsule)</span>
            </span>
          </div>
          <p className="mt-3 text-sm text-slate-500">Not sales. Not compliance paperwork. Pure demo reliability.</p>
        </div>
      </section>

      {/* Key stats / mini infographic */}
      <section className="container py-8">
        <div className="grid-3">
          <div className="card text-center">
            <div className="text-3xl font-bold text-brand-blue">≤10m</div>
            <div className="text-slate-600">Cold boot anywhere</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-brand-blue">20/20</div>
            <div className="text-slate-600">Verifier checks pass</div>
          </div>
          <div className="card text-center">
            <div className="text-3xl font-bold text-brand-blue">0 PII</div>
            <div className="text-slate-600">Synthetic data only</div>
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="container py-10">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">Why founders use AC Capsule</h2>
        <div className="grid-3">
          <Feature title="Runs anywhere">
            Vercel preview link, Docker offline run, and Codespaces fallback. Same experience every time.
          </Feature>
          <Feature title="Evidence built-in">
            Deterministic 20-check verifier with PASS log. Keyboard-only and low-bandwidth paths included.
          </Feature>
          <Feature title="Guided 7-minute script">
            Persona overlays and step hints so <strong>any reviewer</strong> can complete the flow without you.
          </Feature>
          <Feature title="Self-heal + kill-switch">
            Empty-state recovery and a graceful fallback if something unexpected happens.
          </Feature>
          <Feature title="No secrets, no PII">
            Fabricated dataset that looks real but contains no sensitive data.
          </Feature>
          <Feature title="Fast handover">
            Single repo with Vercel deploy + Docker compose, readme, and PASS logs.
          </Feature>
        </div>
      </section>

      {/* Big Infographic */}
      <section className="container py-10">
        <Infographic />
      </section>

      {/* Pricing */}
      <section id="pricing" className="container py-10">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">Pricing (one-time)</h2>
        <div className="grid-3">
          {[
            { name: "Core", price: "$5,000", points: ["Capsule v1", "Synthetic dataset", "Guided 7-min script", "20-check verifier", "Vercel + Docker"], note: "PASS 20/20 across 3 environments or rework + 20% refund option." },
            { name: "Pro", price: "$7,500", points: ["Scenario engine (3 flows)", "Self-heal + kill-switch", "Telemetry replay", "Keyboard-only path", "Reviewer one-pager"], note: "Cold boot ≤10m; zero blockers or rework + 25% refund." },
            { name: "Elite", price: "$10,000", points: ["Offline-only mode", "Kiosk script (demo day)", "Press kit (screenflows)", "2 persona variants"], note: "All runs PASS; rework + 30% refund if we fail." }
          ].map((p) => (
            <div key={p.name} className="card">
              <h3 className="text-xl font-semibold">{p.name}</h3>
              <p className="text-3xl font-bold mt-2 text-brand-blue">{p.price}</p>
              <ul className="mt-4 space-y-2 text-slate-700">
                {p.points.map((pt) => <li key={pt}>• {pt}</li>)}
              </ul>
              <p className="mt-3 text-sm text-slate-500">{p.note}</p>
              <div className="mt-4">
                <a className="btn w-full" href="#book">Choose {p.name}</a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Social proof */}
      <section className="container py-10">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">What founders say</h2>
        <Testimonials />
      </section>

      {/* FAQs */}
      <section className="container py-10">
        <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight mb-4">FAQs</h2>
        <FAQs />
      </section>

      {/* Contact */}
      <section id="book" className="container py-14">
        <div className="card">
          <h2 className="text-2xl sm:text-3xl font-semibold tracking-tight">Get AC Capsule</h2>
          <p className="mt-2 text-slate-700">
            Book a slot at <a className="text-brand-blue underline" href="https://calendly.com/accelerators-club/intro" target="_blank">Calendly</a> or send a message:
          </p>
          <form className="mt-6 grid gap-3 max-w-xl" action="/api/contact" method="POST">
            <input required name="name" placeholder="Your name" className="border rounded-xl px-4 py-3 bg-white/70" />
            <input required type="email" name="email" placeholder="Email" className="border rounded-xl px-4 py-3 bg-white/70" />
            <textarea required name="message" placeholder="Your top demo flow + deadline" rows={5} className="border rounded-xl px-4 py-3 bg-white/70" />
            <button className="btn w-full" type="submit">Send</button>
          </form>
          <p className="mt-3 text-sm text-slate-500">We reply within 24 hours.</p>
        </div>
        <footer className="mt-10 py-8 text-sm text-slate-600">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-3">
            <Brand />
            <nav className="space-x-4">
              <a href="/privacy" className="hover:text-brand-blue">Privacy</a>
              <a href="/terms" className="hover:text-brand-blue">Terms</a>
            </nav>
          </div>
        </footer>
      </section>
    </main>
  );
}
