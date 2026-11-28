# Khayalan Digital v2

Fondasi baru Khayalan Digital: dashboard CEO, kantor 3D interaktif, tim AI, pengelolaan proyek, rencana kerja, Innovation Lab, dan endpoint AI server-side untuk penyedia yang kompatibel dengan format Chat Completions.

## Penting: status fitur

Versi ini adalah **fondasi aplikasi awal**, bukan seluruh sistem perusahaan yang sudah selesai.
- Kantor 3D menggunakan Three.js dari CDN dan geometri 3D yang dirender di browser.
- Proyek, ide, rencana, dan aktivitas saat ini disimpan di browser (localStorage), belum tersinkron antarperangkat.
- AI sungguhan baru aktif setelah API provider dikonfigurasi di Cloudflare Worker.
- Persetujuan rencana tercatat di antarmuka, tetapi eksekusi kode otomatis, editor proyek, GitHub sync, versioning, portal pelanggan, invoice, 2FA, metering biaya, dan deployment approval masih tahap lanjutan.
- Jangan masukkan data rahasia pelanggan pada versi awal ini.

## Menjalankan lokal

1. Pasang Node.js versi LTS.
2. Ekstrak ZIP ini.
3. Buka terminal di folder proyek.
4. Jalankan `npm install`.
5. Jalankan `npm run dev`.

## Deploy ke Cloudflare Workers

1. Login: `npx wrangler login`
2. Deploy: `npm run deploy`
3. Buka URL Worker yang diberikan Cloudflare.

## Mengaktifkan AI sungguhan

Gunakan endpoint penyedia yang kompatibel dengan Chat Completions. Contoh untuk penyedia OpenAI-compatible:

```bash
npx wrangler secret put AI_API_KEY
npx wrangler secret put AI_MODEL
npx wrangler secret put AI_PROVIDER_URL
```

Contoh nilai endpoint (bukan API key): `https://api.openai.com/v1/chat/completions`

Masukkan nama model sesuai provider sebagai nilai `AI_MODEL`. API key disimpan sebagai secret Worker, tidak di frontend.

Setelah deploy, buka `/api/health`. `aiConfigured` harus bernilai `true`.

## Batas anggaran

Target anggaran awal pada UI: Rp100.000/bulan. Saat ini angka tersebut hanya konfigurasi informasi; **belum ada sistem pencatatan biaya atau pemblokiran otomatis**. Jangan menganggap batas biaya sudah ditegakkan sebelum fitur metering dan billing ditambahkan.

## Struktur

- `public/index.html` — aplikasi
- `public/styles.css` — desain responsif
- `public/app.js` — navigasi, penyimpanan lokal, kantor 3D, interaksi AI
- `src/worker.js` — server Worker dan proxy AI
- `wrangler.toml` — konfigurasi Cloudflare
