"use client";
import Image from "next/image";
import Link from "next/link";
import {useEffect,useRef,useState} from "react";
import {ArrowUpRight,ArrowUp,ArrowDown,ArrowRight,Plus,Check,FileText,X} from "lucide-react";
import {evidence,type Lang} from "../lib/profile";
import {matchJob} from "../lib/chat";
import type { PortfolioMedia } from "../lib/media";
import { PersonalHome } from "./personal-home";
import { HomeProjects } from "./home-projects";
import { CvHome } from "./cv-home";

function ReplyMedia({sources}: {sources: Reply["sources"]}) {
 const media = [...new Map(sources.flatMap(source=>source.media ? [[source.media.url,source.media] as const] : [])).values()];
 if (!media.length) return null;
 return <div className="reply-media">{media.map(asset=><figure key={asset.url}>
  {asset.kind === "video" && <video controls playsInline preload="metadata" src={asset.url} aria-label={asset.title}/>}
  {asset.kind === "image" && <Image unoptimized width={1120} height={630} className={asset.url.startsWith("/media/") ? "dashboard-image" : undefined} src={asset.url} alt={asset.title} style={{height:"auto"}} loading="lazy"/>}
  <figcaption><a href={asset.url} target="_blank" rel="noreferrer">{asset.title}{asset.kind === "pdf" && " (PDF)"} <ArrowUpRight size={14}/></a></figcaption>
 </figure>)}</div>;
}

type Reply={answer:string;answers?:{language:Lang;text:string}[];sources:{id:string;title:string;source:string;text:string;media?:PortfolioMedia}[];trace:{router:string;confidence:number|null;generation:string;latencyMs:number}};
type Message={role:"user"|"assistant";text:string;reply?:Reply};
export default function Home(){
 const [tab,setTab]=useState("home"),[lang,setLang]=useState<Lang>("en"),[input,setInput]=useState(""),[messages,setMessages]=useState<Message[]>([]),[busy,setBusy]=useState(false),[error,setError]=useState(""),[job,setJob]=useState(""),[matched,setMatched]=useState(false),[selected,setSelected]=useState<string|null>(null);
 const bottom=useRef<HTMLDivElement>(null),dialog=useRef<HTMLDialogElement>(null);
 const fr=lang==="fr";
 const suggestions=fr
  ?["Quels sont tes principaux projets ?","Quelle expérience as-tu en IA appliquée ?","Quelles certifications possèdes-tu ?"]
  :["What are your main projects?","What applied AI experience do you have?","What certifications do you have?"];
 useEffect(()=>{window.scrollTo(0,0);},[tab]);
 useEffect(()=>{bottom.current?.scrollIntoView({behavior:"smooth",block:"nearest"});},[messages,busy]);
 useEffect(()=>{if(selected)dialog.current?.showModal();else dialog.current?.close();},[selected]);
 async function send(value=input){
 if(!value.trim()||busy)return;const question=value.trim();setTab("chat");setInput("");setError("");setBusy(true);const history=messages.filter(m=>m.role==="user").slice(-2).map(m=>m.text);setMessages(old=>[...old,{role:"user",text:question}]);
 try{const r=await fetch("/api/chat",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({message:question,lang:"auto",fallbackLanguage:lang,history,previousAnswer:messages.findLast(m=>m.role==="assistant")?.text.slice(0,1000)}),signal:AbortSignal.timeout(30000)});const data=await r.json() as Reply & {error?:string};if(!r.ok)throw Error(data.error||"Please try again.");setMessages(old=>[...old,{role:"assistant",text:data.answer,reply:data}]);}catch(e){setError(e instanceof Error?e.message:"Unable to connect. Please try again.");setInput(question);}finally{setBusy(false);}
 }
 const item=evidence.find(e=>e.id===selected);
 const reference=messages.flatMap(m=>m.reply?.sources ?? []).find(s=>s.id===selected);
 const selectedSource=reference ?? (item && {title:item.title,source:item.source,text:item[fr?"fr":"en"]});
 return <div className="shell">
 <header className="portfolio-nav">
  <Link className="portfolio-name" href="/" onClick={event=>{event.preventDefault();setTab("home");}}>Omar Alouche</Link>
  <nav aria-label="Portfolio navigation">
   {[{id:"projects",title:fr?"Projets":"Projects"},{id:"chat",title:"Omar’s Consciousness"},{id:"match",title:fr?"Comparer une offre":"Role fit"},{id:"about",title:fr?"À propos":"About"}].map(link=><button key={link.id} aria-current={tab===link.id?"page":undefined} onClick={()=>setTab(link.id)}>{link.title}</button>)}
  </nav>
  <div className="portfolio-actions"><label className="language"><select aria-label="Site language / Langue du site" value={lang} onChange={event=>setLang(event.target.value as Lang)}><option value="en">English</option><option value="fr">Français</option></select></label><a className="portfolio-contact" href="mailto:omarallouche181@gmail.com">Contact <ArrowUpRight size={16}/></a></div>
 </header>
 <main className="portfolio-main">
  {tab==="home"&&<>
   <section className="portfolio-hero portfolio-hero-profile">
    <div className="hero-content">
     <p>{fr?"Élève ingénieur en génie logiciel":"Software engineering student"}</p>
     <h1>{fr?<>Logiciel, data<br/>et IA appliquée.</>:<>Software, data<br/>and applied AI.</>}</h1>
     <p className="hero-intro">{fr?"Élève ingénieur en dernière année à l’ISIMS, actuellement en échange à la Hochschule Karlsruhe. Je conçois des projets logiciel, data et IA à partir de besoins concrets, en reliant analyse, prototypage et interfaces utiles pour les utilisateurs.":"A final-year ISIMS student currently on exchange at Hochschule Karlsruhe, I build software, data and AI projects around concrete needs. I enjoy connecting analysis, prototyping and user-facing interfaces to turn ideas into useful, testable solutions."}</p>
     <div className="hero-actions"><button onClick={()=>setTab("projects")}>{fr?"Voir mes projets":"Explore projects"} <ArrowUpRight size={17}/></button><button onClick={()=>setTab("chat")}><Image unoptimized width={433} height={577} src="/omar.png" alt=""/> Omar’s Consciousness</button><a className="hero-linkedin" href="https://www.linkedin.com/in/omar-alouche-ai" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={17}/></a></div>
    </div>
    <aside className="hero-availability" aria-label={fr?"Disponibilité":"Availability"}>
     <div className="hero-person"><Image unoptimized width={433} height={577} src="/omar.png" alt="Omar Alouche"/><div><strong>Omar Alouche</strong><span>{fr?"Élève ingénieur · ISIMS":"Engineering student · ISIMS"}</span></div></div>
     <div className="hero-availability-body"><div className="hero-availability-heading"><span>{fr?"RECHERCHE PFE":"FINAL-YEAR INTERNSHIP"}</span><b>{fr?"OUVERT":"OPEN"}</b></div><dl>
      <dt>{fr?"Début":"From"}</dt><dd>{fr?"8 mars 2027":"8 March 2027"}</dd>
      <dt>{fr?"Durée":"Duration"}</dt><dd>{fr?"6 mois":"6 months"}</dd>
      <dt>{fr?"Mobilité":"Mobility"}</dt><dd>{fr?"Mobile sans contrainte géographique":"Open to relocate anywhere"}</dd>
      <dt>{fr?"Domaines":"Focus"}</dt><dd>Software, data, AI</dd>
      <dt>{fr?"Langues":"Languages"}</dt><dd>FR C1 · EN C1 · DE B1</dd>
     </dl></div>
    </aside>
   <button className="hero-down" onClick={()=>setTab("projects")} aria-label={fr?"Voir les projets":"See selected work"}><ArrowDown size={32}/></button>
   </section>
   <div className="portfolio-image"><Image unoptimized width={1058} height={396} src="/omar-hero.png" alt="Omar’s personal montage of sport, film and software development" fetchPriority="high"/></div>
   <CvHome fr={fr}/>
   <PersonalHome fr={fr}/>
  </>}
  {tab==="chat"&&<section className="chat-page">
   {messages.length===0?<><div className="intro"><Image unoptimized width={433} height={577} className="chat-portrait" src="/omar.png" alt="Omar Alouche"/><div className="intro-copy"><h1>Omar’s Consciousness</h1><p>{fr?"Posez une question sur mes projets, mon expérience ou ma disponibilité.":"Ask about my projects, experience, or internship availability."}</p></div></div>
   <div className="prompts"><div className="prompt-heading">{fr?"À découvrir":"Start here"}</div><div className="prompt-grid">{suggestions.map(question=><button key={question} onClick={()=>send(question)}><span>{question}</span><ArrowUpRight size={16}/></button>)}</div></div>
   </>:<div className="conversation"><div className="conversation-heading"><span className="eyebrow">Conversation</span><button onClick={()=>setMessages([])} disabled={busy}>Start fresh <Plus size={14}/></button></div><div className="messages" role="log" aria-label="Conversation" aria-live="polite">{messages.map((m,i)=><article key={i} className={`message ${m.role}`}><div className="message-author">{m.role==="user"?"YOU":<><Image unoptimized width={433} height={577} className="mini-avatar" src="/omar.png" alt=""/> Omar’s Consciousness</>}</div>{m.reply?.answers?.length ? m.reply.answers.map(a=><section key={a.language} lang={a.language}>{m.reply!.answers!.length>1&&<strong>{a.language==="en"?"English":"Français"}</strong>}<p>{a.text}</p></section>) : <p>{m.text}</p>}{m.reply&&<><ReplyMedia sources={m.reply.sources}/>{m.reply.sources.length>0&&<div className="source-heading">{m.reply.answers?.[0]?.language === "fr" ? "Références" : "References"}</div>}<div className="sources">{m.reply.sources.map(s=><button key={s.id} onClick={()=>setSelected(s.id)}><FileText size={12}/>{s.source}<ArrowUpRight size={12}/></button>)}</div><details className="trace"><summary>{m.reply.trace.generation}</summary><p>Routing: {m.reply.trace.router}{m.reply.trace.confidence!==null?` · confidence ${m.reply.trace.confidence.toFixed(2)} (routing only)`:""}<br/>Response time: {m.reply.trace.latencyMs} ms · Evidence: {m.reply.sources.length} profile entries.<br/>Evidence cards show retrieved context; generated statements may still need verification.</p></details></>}</article>)}{busy&&<div className="thinking"><span/><span/><span/> Preparing an answer…</div>}<div ref={bottom}/></div></div>}
   <div className="composer-area">{error&&<p role="alert" className="error">{error}</p>}<form className="composer" onSubmit={e=>{e.preventDefault();send();}}><textarea aria-label="Ask about Omar" maxLength={3000} value={input} onChange={e=>setInput(e.target.value)} placeholder={fr?"Posez une question sur mon parcours…":"What would you like to know about me?"} rows={1} onKeyDown={e=>{if(e.key==="Enter"&&!e.shiftKey){e.preventDefault();send();}}}/><button type="submit" disabled={busy||!input.trim()} aria-label="Send message"><ArrowUp size={22}/></button></form><div className="composer-foot"><span>{fr?"Assistant IA fondé sur le portfolio d’Omar.":"AI assistant based on Omar’s portfolio."}</span></div></div>
  </section>}
  {tab==="projects"&&<HomeProjects fr={fr} ask={send}/>} 
  {tab==="match"&&<section className="content-page"><h1>Compare a role</h1><p className="page-description">Paste a job description to find responsibilities and technologies that connect to my projects.</p><form onSubmit={e=>{e.preventDefault();setMatched(true);}}><label className="field-label" htmlFor="job">Job description</label><textarea id="job" className="job-input" placeholder="We’re looking for an intern who enjoys Python, SQL and applied AI…" maxLength={12000} required value={job} onChange={e=>{setJob(e.target.value);setMatched(false);}}/><button className="primary" type="submit">Find relevant experience <ArrowRight size={16}/></button></form>{matched&&<div className="match-results"><h2>Relevant experience</h2>{matchJob(job).length===0?<p>No supported matches were found. Ask about a specific responsibility in the chat.</p>:matchJob(job).map(r=><div className="match-row" key={r.skill}><span className={r.sourceId?"match-check":"match-open"}>{r.sourceId?<Check size={15}/>:"?"}</span><div><strong>{r.skill}</strong><p>{r.detail}</p></div>{r.sourceId?<button onClick={()=>setSelected(r.sourceId)}>See evidence <ArrowUpRight size={14}/></button>:<span>Discuss with Omar</span>}</div>)}<p className="small">No suitability percentage is assigned. Missing evidence means “ask Omar,” not “no experience.”</p></div>}</section>}
  {tab==="about"&&<section className="content-page"><h1>{fr ? "À propos du portfolio" : "About this portfolio"}</h1><p className="page-description">{fr ? "Omar’s Consciousness utilise des extraits sélectionnés du CV et des projets pour répondre aux questions en français et en anglais. Les références sous chaque réponse ouvrent l’extrait ou la ressource correspondante." : "Omar’s Consciousness uses selected CV and project material to answer questions in English and French. References below each reply open the supporting excerpt or media."}</p><p className="page-description">{fr ? "Les questions sont traitées par le fournisseur de modèle de langage. La conversation reste dans l’onglet actuel du navigateur." : "Questions are processed by the language model provider. This site keeps the conversation in the current browser tab."}</p><a className="certificate-document-link" href="/media/omar-alouche-certificates.pdf" target="_blank" rel="noreferrer"><FileText size={18}/><span><small>{fr ? "DOCUMENT PUBLIC" : "PUBLIC DOCUMENT"}</small><strong>{fr ? "Ouvrir le dossier de certificats" : "Open the certificate bundle"}</strong></span></a></section>}
  <footer><span>Omar Alouche · 2026</span></footer>
 </main>
 <dialog ref={dialog} onCancel={()=>setSelected(null)} onClick={e=>{if(e.target===dialog.current)setSelected(null);}}>{selectedSource&&<><button className="close" onClick={()=>setSelected(null)} aria-label="Close evidence"><X size={20}/></button><span className="eyebrow">SOURCE / RÉFÉRENCE</span><h2>{selectedSource.title}</h2><div className="source-origin"><FileText size={16}/>{selectedSource.source}</div><p>{selectedSource.text}</p>{item&&<button className="primary" onClick={()=>{setSelected(null);send(`Tell me more about ${item.title}`);}}>Ask about this <ArrowRight size={16}/></button>}</>}</dialog>
 </div>;
}

