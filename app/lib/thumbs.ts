// Alamat thumbnail demo di public/demos. Dipisah dari lib/demos.ts supaya komponen klien (DemoGallery) bisa memakainya
// tanpa membawa data semua demo ke bundelnya. Jangan mengirim pola seperti "/demos/{slug}.webp" sebagai prop:
// pola itu ikut tertulis di HTML, lalu Googlebot membacanya sebagai alamat sungguhan (404 di Search Console, 25 Des 2026).

/** Versi thumbnail public/demos: naikkan setiap kali thumbnail ditangkap ulang. Nama berkasnya tetap (<slug>.webp)
 *  sedangkan CDN & peramban menyimpannya 7 hari, jadi versi ini yang membuat tampilan baru langsung terlihat. */
export const THUMB_V = '20261104'
export const demoThumb = (slug: string) => `/demos/${slug}.webp?v=${THUMB_V}`

/** srcset thumbnail demo: 360w, 480w, berkas utamanya (720w), dan 1080w untuk kartu lebar di layar retina. */
export const demoSrcSet = (slug: string) =>
  `/demos/${slug}-360.webp?v=${THUMB_V} 360w, /demos/${slug}-480.webp?v=${THUMB_V} 480w, /demos/${slug}.webp?v=${THUMB_V} 720w, /demos/${slug}-1080.webp?v=${THUMB_V} 1080w`
