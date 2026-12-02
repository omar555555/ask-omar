import { env } from "cloudflare:workers";
import { clefConfigured, type Config } from "../../../lib/chat";
export function GET(){const config=env as Config;return Response.json({clef:clefConfigured(config),jev:(config.ROUTER_PROVIDER==="jev"&&!!config.TYPESAFE_API_KEY)||(config.ROUTER_PROVIDER==="jev-vercel"&&!!config.AI_GATEWAY_API_KEY),generation:!!(config.GROQ_API_KEY||(config.ANTHROPIC_API_KEY&&config.ANTHROPIC_MODEL))},{headers:{"Cache-Control":"no-store"}});}
