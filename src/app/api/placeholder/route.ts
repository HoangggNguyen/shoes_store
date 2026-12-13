const PALETTE = ["#dbe4f0", "#e7dfd3", "#d9e8dc", "#eadcf0", "#f0e0dc", "#dde7ea"];

const esc = (s: string) => s.replace(/[<>&"']/g, (c) => ({ "<": "&lt;", ">": "&gt;", "&": "&amp;", '"': "&quot;", "'": "&#39;" })[c]!);

export async function GET(req: Request) {
  const sp = new URL(req.url).searchParams;
  const text = esc((sp.get("text") ?? "Sneaker").slice(0, 40));
  const n = Math.max(1, Number(sp.get("n")) || 1);
  let h = 0;
  for (const ch of text) h = (h * 31 + ch.charCodeAt(0)) >>> 0;
  const bg = PALETTE[(h + n) % PALETTE.length];
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="800" viewBox="0 0 800 800">
<rect width="800" height="800" fill="${bg}"/>
<g transform="translate(400 400) rotate(${(n - 2) * 6})" fill="#111" opacity=".85">
<path d="M-220 60 C-200 -20 -120 -90 -40 -70 L40 -20 C120 0 190 20 220 70 L220 110 L-220 110 Z"/>
<rect x="-220" y="110" width="440" height="26" rx="13" fill="#fff" stroke="#111" stroke-width="4"/></g>
<text x="400" y="640" font-family="Arial,sans-serif" font-size="34" font-weight="700" text-anchor="middle" fill="#0f1b2d">${text}</text>
<text x="400" y="690" font-family="Arial,sans-serif" font-size="22" text-anchor="middle" fill="#6b7280">ảnh ${n} · placeholder</text></svg>`;
  return new Response(svg, { headers: { "Content-Type": "image/svg+xml; charset=utf-8", "Cache-Control": "public, max-age=86400" } });
}
