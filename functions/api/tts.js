/**
 * Cloudflare Pages Function - High Fidelity Natural Human Indonesian Voice TTS
 * Endpoint: /api/tts
 * 100% Suara Manusia Asli Tanpa Efek Robot (Full Audio Stream Concatenation)
 */

async function fetchGoogleTtsChunk(text) {
  const url = `https://translate.google.com/translate_tts?ie=UTF-8&tl=id&client=tw-ob&q=${encodeURIComponent(text)}`;
  const res = await fetch(url, {
    headers: {
      "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
      "Referer": "https://translate.google.com/"
    },
    cf: {
      cacheEverything: true,
      cacheTtl: 86400 * 30
    }
  });

  if (!res.ok) return null;
  return await res.arrayBuffer();
}

export async function onRequest(context) {
  const { request } = context;
  const url = new URL(request.url);

  if (request.method === "OPTIONS") {
    return new Response(null, {
      status: 204,
      headers: {
        "Access-Control-Allow-Origin": "*",
        "Access-Control-Allow-Methods": "GET, OPTIONS",
        "Access-Control-Allow-Headers": "Content-Type",
        "Access-Control-Max-Age": "86400"
      }
    });
  }

  const rawText = url.searchParams.get("text") || url.searchParams.get("q") || "";
  if (!rawText.trim()) {
    return new Response(JSON.stringify({ error: "Missing text parameter" }), {
      status: 400,
      headers: { "Content-Type": "application/json" }
    });
  }

  // Bersihkan format markdown & singkatan agar dibaca sangat natural
  const clean = rawText
    .replace(/[*_`#•]/g, ' ')
    .replace(/https?:\/\/\S+/g, '')
    .replace(/[\u{1F600}-\u{1F64F}\u{1F300}-\u{1F5FF}\u{1F680}-\u{1F6FF}\u{1F700}-\u{1F77F}\u{1F780}-\u{1F7FF}\u{1F800}-\u{1F8FF}\u{1F900}-\u{1F9FF}\u{1FA00}-\u{1FA6F}\u{1FA70}-\u{1FAFF}\u{2600}-\u{26FF}\u{2700}-\u{27BF}]/gu, '')
    .replace(/\bRp\.?\s*([0-9.,]+)/gi, '$1 Rupiah')
    .replace(/\bpcs\b/gi, 'potong')
    .replace(/\bspk\b/gi, 'S P K')
    .replace(/\bwa\b/gi, 'WhatsApp')
    .replace(/\bpdl\b/gi, 'P D L')
    .replace(/\bpdh\b/gi, 'P D H')
    .replace(/\bpt\b/gi, 'P T')
    .replace(/\s+/g, ' ')
    .trim();

  // Pisahkan kalimat menjadi potongan maks ~90 karakter untuk kejernihan suara maksimal
  const sentences = clean.match(/[^.!?,\n]+[.!?,\n]*|\s*[^.!?,\n]+$/g) || [clean];
  const chunks = [];
  let currentChunk = "";

  for (const s of sentences) {
    const trimmed = s.trim();
    if (!trimmed) continue;
    if ((currentChunk + " " + trimmed).length <= 95) {
      currentChunk += (currentChunk ? " " : "") + trimmed;
    } else {
      if (currentChunk) chunks.push(currentChunk);
      currentChunk = trimmed.slice(0, 95);
    }
    // Batasi maks 3-4 potongan agar audio tidak terlalu panjang dan respon instan
    if (chunks.length >= 3) break;
  }
  if (currentChunk && chunks.length < 3) chunks.push(currentChunk);

  if (chunks.length === 0) chunks.push(clean.slice(0, 95));

  try {
    const buffers = [];
    for (const chunk of chunks) {
      const buf = await fetchGoogleTtsChunk(chunk);
      if (buf) buffers.push(new Uint8Array(buf));
    }

    if (buffers.length > 0) {
      // Gabungkan seluruh buffer MP3
      const totalLen = buffers.reduce((acc, b) => acc + b.length, 0);
      const combined = new Uint8Array(totalLen);
      let offset = 0;
      for (const b of buffers) {
        combined.set(b, offset);
        offset += b.length;
      }

      return new Response(combined, {
        status: 200,
        headers: {
          "Content-Type": "audio/mpeg",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "public, max-age=86400, s-maxage=604800"
        }
      });
    }
  } catch (err) {}

  return new Response(JSON.stringify({ error: "Failed to stream natural audio" }), {
    status: 502,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    }
  });
}
