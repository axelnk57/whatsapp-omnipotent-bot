export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (request.method === "GET" && url.pathname === "/webhook") {
      const mode = url.searchParams.get("hub.mode");
      const token = url.searchParams.get("hub.verify_token");
      const challenge = url.searchParams.get("hub.challenge");

      if (
        mode === "subscribe" &&
        token === env.WHATSAPP_VERIFY_TOKEN &&
        challenge
      ) {
        return new Response(challenge, { status: 200 });
      }

      return new Response("Forbidden", { status: 403 });
    }

    if (request.method === "POST" && url.pathname === "/webhook") {
      const body = await request.json();
      console.log("WhatsApp webhook received", body);
      return Response.json({ received: true });
    }

    if (url.pathname === "/health") {
      return Response.json({
        status: "online",
        service: "WhatsApp Omnipotent Bot"
      });
    }

    return new Response("WhatsApp Omnipotent Bot API");
  }
};
export default {
  async fetch(request, env) {
    const url = new URL(request.url);

    if (url.pathname === "/health") {
      return Response.json({
        status: "online",
        name: "WhatsApp Omnipotent Bot",
        platform: "Cloudflare Workers"
      });
    }

    return Response.json({
      message: "WhatsApp Omnipotent Bot API",
      status: "ready"
    });
  }
};
