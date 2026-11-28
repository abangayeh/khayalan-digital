const json = (data, status = 200) =>
  new Response(JSON.stringify(data), {
    status,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "no-store",
      "x-content-type-options": "nosniff"
    }
  });

function corsHeaders(request) {
  const origin = request.headers.get("Origin") || "";
  return {
    "access-control-allow-origin": origin || "*",
    "access-control-allow-methods": "GET, POST, OPTIONS",
    "access-control-allow-headers": "content-type",
    "vary": "Origin"
  };
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "OPTIONS" && url.pathname.startsWith("/api/")) {
      return new Response(null, {
        status: 204,
        headers: corsHeaders(request)
      });
    }

    if (url.pathname === "/api/health") {
      return json({
        ok: true,
        app: env.APP_NAME || "Khayalan Digital",
        aiConfigured: Boolean(
          env.AI_API_KEY &&
          env.AI_MODEL &&
          env.AI_PROVIDER_URL
        ),
        budgetIdr: Number(env.AI_MONTHLY_BUDGET_IDR || 100000)
      });
    }

    if (url.pathname === "/api/ai/chat" && request.method === "POST") {
      if (!env.AI_API_KEY || !env.AI_MODEL || !env.AI_PROVIDER_URL) {
        return json({
          error: "AI belum dikonfigurasi.",
          detail: "Atur AI_PROVIDER_URL, AI_MODEL, dan AI_API_KEY sebagai Cloudflare Worker secrets/vars."
        }, 503);
      }

      let body;

      try {
        body = await request.json();
      } catch {
        return json({
          error: "Format permintaan tidak valid."
        }, 400);
      }

      const messages = Array.isArray(body.messages)
        ? body.messages.slice(-20)
        : [];

      if (!messages.length) {
        return json({
          error: "Pesan belum diisi."
        }, 400);
      }

      const safeMessages = messages.map(m => ({
        role: ["system", "user", "assistant"].includes(m.role)
          ? m.role
          : "user",
        content: String(m.content || "").slice(0, 12000)
      }));

      const system = {
        role: "system",
        content: "Anda adalah asisten utama Khayalan Digital, perusahaan pengembang website dan aplikasi. Berkomunikasilah dalam Bahasa Indonesia. Bantu menyusun rencana, analisis kebutuhan, dan langkah kerja. Jangan mengaku telah mengubah file, menjalankan tes, menghubungkan layanan, atau menerbitkan aplikasi jika tindakan itu belum benar-benar dilakukan melalui alat yang tersedia. Untuk perubahan proyek, buat rencana terlebih dahulu dan tunggu persetujuan CEO."
      };

      try {
        const upstream = await fetch(env.AI_PROVIDER_URL, {
          method: "POST",
          headers: {
            "authorization": `Bearer ${env.AI_API_KEY}`,
            "content-type": "application/json"
          },
          body: JSON.stringify({
            model: env.AI_MODEL,
            messages: [system, ...safeMessages],
            temperature: 0.6
          })
        });

        const data = await upstream.json().catch(() => ({}));

        if (!upstream.ok) {
          return json({
            error: "Penyedia AI mengembalikan kesalahan.",
            providerStatus: upstream.status,
            detail: data.error?.message ||
              data.message ||
              "Periksa konfigurasi penyedia AI."
          }, 502);
        }

        const answer =
          data.choices?.[0]?.message?.content ||
          data.output_text ||
          data.content?.[0]?.text ||
          "AI tidak mengembalikan teks jawaban.";

        return json({
          ok: true,
          answer,
          usage: data.usage || null
        });

      } catch (error) {
        return json({
          error: "Tidak dapat menghubungi penyedia AI.",
          detail: error.message
        }, 502);
      }
    }

    if (url.pathname.startsWith("/api/")) {
      return json({
        error: "Endpoint API tidak ditemukan."
      }, 404);
    }

    const response = await env.ASSETS.fetch(request);
    const headers = new Headers(response.headers);

    headers.set("x-content-type-options", "nosniff");
    headers.set(
      "referrer-policy",
      "strict-origin-when-cross-origin"
    );

    return new Response(response.body, {
      status: response.status,
      headers
    });
  }
};
