const json = (data, status = 200) => {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json; charset=utf-8",
      "Cache-Control": "no-store"
    }
  });
};

export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    // API: pemeriksaan kondisi server
    if (url.pathname === "/api/health") {
      return json({
        success: true,
        app: "Khayalan Digital",
        version: "2.0.0",
        aiConfigured: Boolean(
          env.AI_API_KEY &&
          env.AI_PROVIDER_URL &&
          env.AI_MODEL
        )
      });
    }

    // API: komunikasi dengan AI
    if (
      url.pathname === "/api/ai/chat" &&
      request.method === "POST"
    ) {
      if (
        !env.AI_API_KEY ||
        !env.AI_PROVIDER_URL ||
        !env.AI_MODEL
      ) {
        return json({
          success: false,
          error: "AI belum dikonfigurasi. API key, provider URL, dan model perlu diatur."
        }, 503);
      }

      try {
        const body = await request.json();

        const messages = Array.isArray(body.messages)
          ? body.messages
          : [
              {
                role: "user",
                content: body.message || ""
              }
            ];

        if (!messages.length) {
          return json({
            success: false,
            error: "Pesan tidak boleh kosong."
          }, 400);
        }

        const response = await fetch(env.AI_PROVIDER_URL, {
          method: "POST",
          headers: {
            "Authorization": `Bearer ${env.AI_API_KEY}`,
            "Content-Type": "application/json"
          },
          body: JSON.stringify({
            model: env.AI_MODEL,
            messages
          })
        });

        const result = await response.json();

        if (!response.ok) {
          return json({
            success: false,
            error: result.error?.message ||
              "Provider AI mengalami masalah."
          }, response.status);
        }

        const reply =
          result.choices?.[0]?.message?.content ||
          "AI belum memberikan jawaban.";

        return json({
          success: true,
          reply,
          usage: result.usage || null
        });

      } catch (error) {
        return json({
          success: false,
          error: "Gagal menghubungi layanan AI.",
          detail: error.message
        }, 500);
      }
    }

    // Halaman website dan file statis
    if (env.ASSETS) {
      return env.ASSETS.fetch(request);
    }

    return new Response("Khayalan Digital server is running.", {
      status: 200
    });
  }
};
