export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    if (url.pathname === "/vitrine/og-vitrine-artisys.jpg") {
      const asset = await env.ASSETS.fetch(new URL("/vitrine/og-vitrine-artisys.jpg", url));
      const b64 = (await asset.text()).trim();
      const bin = Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
      return new Response(bin, {
        headers: {
          "content-type": "image/jpeg",
          "cache-control": "public, max-age=86400",
        },
      });
    }
    return env.ASSETS.fetch(request);
  },
};
