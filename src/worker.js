export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const response = await env.ASSETS.fetch(request);

    if (url.pathname.startsWith("/gpx/")) {
      const filename = url.pathname.split("/").pop();
      const headers = new Headers(response.headers);
      headers.set("Content-Type", "application/gpx+xml");
      headers.set("Content-Disposition", `attachment; filename="${filename}"`);
      return new Response(response.body, { status: response.status, headers });
    }

    return response;
  }
};
