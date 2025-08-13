export function CTA({ href = "#book", children = "Get AC Capsule" }: { href?: string; children?: string }) {
  return <a className="btn" href={href}>{children}</a>;
}
