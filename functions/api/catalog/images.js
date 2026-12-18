/**
 * Cloudflare Pages Functions - Proxy Otomatis untuk API Katalog ERP
 * Endpoint: /api/catalog/images
 * Menjembatani request browser dari www.armeycustom.com ke app.armeycustom.my.id
 * Melenyapkan kendala CORS & menyatukan origin dengan cache edge cepat.
 */

export async function onRequestGet(context) {
  const ERP_URL = "https://app.armeycustom.my.id/api/catalog/images";

  try {
    const response = await fetch(ERP_URL, {
      headers: {
        "Accept": "application/json",
        "User-Agent": "ArmeyCustom-Website-Sync/1.0"
      },
      cf: {
        cacheTtl: 60, // Cache di edge Cloudflare selama 1 menit agar sangat cepat
        cacheEverything: true
      }
    });

    if (!response.ok) {
      return new Response(JSON.stringify({ success: false, message: "ERP API returned status " + response.status }), {
        status: response.status,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Cache-Control": "no-cache"
        }
      });
    }

    const data = await response.json();

    // Optimasi: Ganti data base64 raksasa dengan path lokal CDN cepat agar payload ringan (hanya 5KB bukan 45MB)
    if (data && data.images) {
      for (const [k, v] of Object.entries(data.images)) {
        if (typeof v === 'string' && v.startsWith('data:image/')) {
          data.images[k] = '/images/catalog/' + k + '.jpg';
        }
      }
    }

    return new Response(JSON.stringify(data), {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "public, max-age=60, s-maxage=300"
      }
    });
  } catch (error) {
    return new Response(JSON.stringify({ success: false, error: error.message }), {
      status: 500,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*"
      }
    });
  }
}
