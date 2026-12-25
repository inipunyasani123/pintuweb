import { DEMOS } from '../lib/demos'

// Indeks peta situs semua demo (<slug>.pintuweb.id/sitemap.xml), supaya cukup satu alamat yang dikirim ke Search Console.
// Boleh lintas subdomain karena seluruh pintuweb.id terverifikasi sebagai satu properti domain di sana.
// Demo Sribu sengaja noindex dan tidak punya peta situs.
const TANPA_PETA = new Set(['sribu'])

export const dynamic = 'force-static'

export function GET() {
  const isi = DEMOS.filter((d) => !TANPA_PETA.has(d.slug))
    .map((d) => `  <sitemap><loc>${new URL('/sitemap.xml', d.url).href}</loc></sitemap>`)
    .join('\n')
  return new Response(`<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${isi}\n</sitemapindex>\n`, {
    headers: { 'content-type': 'application/xml; charset=utf-8' },
  })
}
