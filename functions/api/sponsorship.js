/**
 * Cloudflare Pages Functions - Proxy Otomatis untuk API Sponsorship ERP
 * Endpoint: /api/sponsorship
 * Menjembatani formulir sponsorship dari www.armeycustom.com ke app.armeycustom.my.id/api/sponsorship
 * Melenyapkan kendala CORS secara permanen dengan native Same-Origin request.
 */

const ERP_SPONSORSHIP_URL = "https://app.armeycustom.my.id/api/sponsorship";

export async function onRequestOptions() {
  return new Response(null, {
    status: 204,
    headers: {
      "Access-Control-Allow-Origin": "*",
      "Access-Control-Allow-Methods": "GET, POST, OPTIONS",
      "Access-Control-Allow-Headers": "Content-Type, Authorization",
      "Access-Control-Max-Age": "86400",
    },
  });
}

export async function onRequestPost(context) {
  try {
    const body = await context.request.json();

    const response = await fetch(ERP_SPONSORSHIP_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "Accept": "application/json",
        "User-Agent": "ArmeyCustom-Website-Proxy/1.0",
      },
      body: JSON.stringify(body),
    });

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || "Gagal menghubungkan ke server ERP",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }
}

export async function onRequestGet(context) {
  try {
    const response = await fetch(ERP_SPONSORSHIP_URL, {
      method: "GET",
      headers: {
        "Accept": "application/json",
        "User-Agent": "ArmeyCustom-Website-Proxy/1.0",
      },
    });

    const data = await response.json();

    return new Response(JSON.stringify(data), {
      status: response.status,
      headers: {
        "Content-Type": "application/json",
        "Access-Control-Allow-Origin": "*",
        "Cache-Control": "no-store",
      },
    });
  } catch (error) {
    return new Response(
      JSON.stringify({
        success: false,
        error: error.message || "Gagal memuat data sponsorship dari ERP",
      }),
      {
        status: 500,
        headers: {
          "Content-Type": "application/json",
          "Access-Control-Allow-Origin": "*",
        },
      }
    );
  }
}
