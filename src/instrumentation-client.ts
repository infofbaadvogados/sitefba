import { initBotId } from "botid/client/core";

// Só ativa o Vercel BotID no cliente quando explicitamente habilitado no painel da Vercel
// (evita interceptar window.fetch quando o add-on não está ativo no projeto).
if (process.env.NEXT_PUBLIC_VERCEL_BOTID_ENABLED === "true") {
  initBotId({
    protect: [{ path: "/api/contact", method: "POST" }],
  });
}
