import { env } from "cloudflare:workers";
import { answer, type Config } from "../../../lib/chat";
import { replyLanguage } from "../../../lib/reply-language";
import type { Passage } from "../../../lib/passages";
import publicPassages from "../../../lib/pfe.public.json";

const localIndex = import.meta.glob("../../../lib/pfe.local.json", { eager: true, import: "default" }) as Record<string, Passage[]>;
const passages = import.meta.env.DEV ? [...publicPassages, ...(Object.values(localIndex)[0] ?? [])] : publicPassages;
export async function POST(request:Request){
 const origin=request.headers.get("origin");if(origin&&origin!==new URL(request.url).origin)return Response.json({error:"Origin not allowed"},{status:403});
 try{
 const raw=await request.text();if(raw.length>12000)return Response.json({error:"Please shorten your message."},{status:413});
 const body=JSON.parse(raw);
 if(typeof body.message!=="string"||!body.message.trim()||body.message.length>3000)return Response.json({error:"Enter a question between 1 and 3,000 characters."},{status:400});
 const history=Array.isArray(body.history)?body.history.filter((x:unknown)=>typeof x==="string"&&x.length<=3000).slice(-2):[];
 const question = body.message.trim();
 const lang = body.lang === "both" || body.lang === "en" || body.lang === "fr"
  ? body.lang
  : replyLanguage(question, history, body.fallbackLanguage === "fr" ? "fr" : "en");
 const previousAnswer = typeof body.previousAnswer === "string" ? body.previousAnswer.slice(0, 1000) : "";
 return Response.json(await answer(question,lang,env as Config,history,fetch,passages,previousAnswer),{headers:{"Cache-Control":"no-store"}});
 }catch{return Response.json({error:"The request could not be read. Please try again."},{status:400});}
}
