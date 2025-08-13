import { NextRequest, NextResponse } from "next/server";

export const runtime = "nodejs"; // ensure Node runtime for fs fallback

export async function POST(req: NextRequest) {
  const formData = await req.formData();
  const name = String(formData.get("name") || "");
  const email = String(formData.get("email") || "");
  const message = String(formData.get("message") || "");

  if (!name || !email || !message) {
    return NextResponse.json({ ok: false, error: "Missing fields" }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM || "noreply@example.com";
  const to = process.env.RESEND_TO;

  try {
    if (apiKey && to) {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Authorization": `Bearer ${apiKey}`
        },
        body: JSON.stringify({
          from,
          to,
          subject: `New inquiry from ${name}`,
          text: `Name: ${name}\nEmail: ${email}\n\n${message}`
        })
      });
      if (!res.ok) {
        const t = await res.text().catch(() => "");
        console.error("Resend error:", res.status, t);
        throw new Error("Resend API error");
      }
    } else {
      // Fallback: write to ephemeral /tmp (non-persistent)
      const fs = await import("fs/promises");
      const path = "/tmp/contacts.json";
      let arr: any[] = [];
      try {
        const prev = await fs.readFile(path, "utf-8");
        arr = JSON.parse(prev);
      } catch {}
      arr.push({ ts: Date.now(), name, email, message });
      await fs.writeFile(path, JSON.stringify(arr, null, 2), "utf-8");
    }

    return NextResponse.json({ ok: true });
  } catch (e) {
    console.error("Contact route error:", e);
    return NextResponse.json({ ok: false, error: "Server error" }, { status: 500 });
  }
}
