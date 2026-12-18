/**
 * Cloudflare Pages Function - Proxy API Live Orders ARMEY ERP
 * Endpoint: /api/orders
 * Menyediakan CORS dan proxy server-side ke https://app.armeycustom.my.id/api/orders
 */

export async function onRequest(context) {
  const ERP_API_URL = "https://app.armeycustom.my.id/api/orders";

  try {
    const response = await fetch(ERP_API_URL, {
      method: "GET",
      headers: {
        "Accept": "application/json",
        "User-Agent": "ArmeyCustomCloudflareProxy/1.0"
      },
      cf: {
        cacheTtl: 15,
        cacheEverything: true
      }
    });

    if (response.ok) {
      const data = await response.json();
      return new Response(JSON.stringify(data), {
        status: 200,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
          "Access-Control-Allow-Methods": "GET, OPTIONS",
          "Cache-Control": "public, max-age=15, s-maxage=30"
        }
      });
    }
  } catch (err) {
    // If backend fails
  }

  return new Response(JSON.stringify({
    success: false,
    message: "ERP connection failed, fallback to local database."
  }), {
    status: 502,
    headers: {
      "Content-Type": "application/json",
      "Access-Control-Allow-Origin": "*"
    }
  });
}
