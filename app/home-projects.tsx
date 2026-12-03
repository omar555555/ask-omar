import Image from "next/image";
import { ArrowUpRight } from "lucide-react";

export function HomeProjects({ fr, ask }: { fr: boolean; ask: (question: string) => void }) {
  return (
    <section className="portfolio-work" id="selected-work" aria-labelledby="selected-work-heading">
      <h2 id="selected-work-heading">{fr ? "Projets sélectionnés" : "Selected work"}</h2>
      <div className="home-case-studies">
        <article className="home-case home-case-feature">
          <div className="home-case-copy">
            <p className="home-case-category">KNIME · PostgreSQL · Metabase</p>
            <h3>{fr ? "Analyse des performances aériennes" : "Airline performance analytics"}</h3>
            <p>{fr ? "En équipe, nous avons intégré quatre formats de données dans un entrepôt en étoile. J’ai contribué à définir la granularité et sept indicateurs de ponctualité, de trafic et de revenus." : "Our team brought four data formats into a star-schema warehouse. I helped define the data granularity and seven indicators for punctuality, passenger traffic and revenue."}</p>
            <button onClick={() => ask(fr ? "Quel était ton rôle dans le projet BI aérienne ?" : "What was your contribution to the airline BI project?")}>{fr ? "Parler du projet" : "Ask about the project"} <ArrowUpRight size={16}/></button>
          </div>
          <div className="home-case-media">
            <video controls playsInline preload="none" poster="/media/airline-bi-poster.webp" src="/media/airline-bi.mp4" aria-label={fr ? "Démonstration du projet BI aérienne" : "Airline BI project walkthrough"}/>
            <details>
              <summary>{fr ? "Voir le schéma de l’entrepôt" : "View the warehouse schema"}</summary>
              <a href="/media/airline-schema.png" target="_blank" rel="noreferrer"><Image unoptimized src="/media/airline-schema.png" alt={fr ? "Schéma en étoile de l’entrepôt de données des vols" : "Star schema for the flight data warehouse"} width="1152" height="648" loading="lazy"/></a>
              <p>{fr ? "Présentation du projet, page 7." : "Project presentation, page 7."}</p>
            </details>
          </div>
        </article>
        <article className="home-case home-case-feature">
          <div className="home-case-copy">
          <p className="home-case-category">Python · Power BI</p>
          <h3>{fr ? "Prévision des ventes de pièces" : "Spare-parts forecasting"}</h3>
          <p>{fr ? "Chez Mercedes-Benz Sfax Silver Star, j’ai consolidé quatre exports ERP pour analyser 5 652 références, prévoir les ventes et classer les mouvements de stock." : "At Mercedes-Benz Sfax Silver Star, I combined four ERP exports covering 5,652 part references to forecast sales and classify inventory movements."}</p>
          <a href="/media/mercedes-project-summary.pdf" target="_blank" rel="noreferrer">{fr ? "Lire la synthèse (PDF)" : "Read the project summary (PDF)"} <ArrowUpRight size={16}/></a>
          </div>
          <div className="home-case-media">
            <video controls playsInline preload="none" poster="/media/mercedes-bi-poster.webp" src="/media/mercedes-bi-walkthrough.mp4" aria-label={fr ? "Démonstration Power BI Mercedes-Benz" : "Mercedes-Benz Power BI walkthrough"}/>
            <details><summary>{fr ? "Voir la page Analyse IA" : "View the AI Analysis dashboard"}</summary><a href="/media/mercedes-ai-analysis.png"><Image unoptimized width={1120} height={630} src="/media/mercedes-ai-analysis.png" alt="Power BI · Analyse IA" loading="lazy"/></a></details>
          </div>
        </article>
        <article className="home-case home-case-feature">
          <div className="home-case-copy">
          <p className="home-case-category">PyTorch · YOLOv8 · Streamlit</p>
          <h3>{fr ? "Vision par ordinateur au CRNS" : "Computer vision at CRNS"}</h3>
          <p>{fr ? "J’ai annoté des images, entraîné des modèles de détection, documenté leurs erreurs et créé une démonstration Streamlit pour ce prototype de recherche." : "I annotated images, trained detection models, documented missed detections and built a Streamlit demo for this research prototype."}</p>
          <button onClick={() => ask(fr ? "Comment as-tu évalué le projet de vision au CRNS ?" : "How did you evaluate the computer vision project at CRNS?")}>{fr ? "Parler de l’évaluation" : "Ask about model evaluation"} <ArrowUpRight size={16}/></button>
          </div>
          <div className="home-case-media"><ol className="home-case-flow">{(fr ? ["Annoter les lésions dans Roboflow", "Comparer les modèles YOLO", "Présenter les résultats dans Streamlit"] : ["Annotate lesions in Roboflow", "Compare YOLO models", "Show detections in Streamlit"]).map(step => <li key={step}>{step}</li>)}</ol><a href="https://app.roboflow.com/omar55/ai-for-dermatology/browse?queryText=&pageSize=100&startingIndex=0&browseQuery=true" target="_blank" rel="noreferrer">{fr ? "Voir le jeu de données" : "View the dataset"} <ArrowUpRight size={16}/></a></div>
        </article>
        <article className="home-case home-case-feature">
          <div className="home-case-copy">
          <p className="home-case-category">React · Spring Boot · MongoDB</p>
          <h3>{fr ? "Gestion des soutenances" : "Academic defense scheduling"}</h3>
          <p>{fr ? "Le projet d’équipe regroupe cinq microservices REST. J’ai contribué à l’interface React de gestion des salles, créneaux et réservations." : "Our team built five REST microservices. I contributed to the React interface for rooms, time slots and reservations."}</p>
          <a href="https://github.com/amamiwissal783-blip/gestion-soutenances" target="_blank" rel="noreferrer">GitHub <ArrowUpRight size={16}/></a>
          <button onClick={() => ask(fr ? "Quels sont les cinq microservices du projet de soutenances ?" : "What are the five microservices in the defense scheduling project?")}>{fr ? "Parler de l’architecture" : "Ask about the architecture"} <ArrowUpRight size={16}/></button>
          </div>
          <div className="home-case-media">
            <video controls playsInline preload="none" poster="/media/defense-stack.png" src="/media/defense-scheduling.mp4" aria-label={fr ? "Démonstration du projet de soutenances" : "Academic defense scheduling demo"}/>
            <details><summary>{fr ? "Voir les cinq microservices" : "View the five microservices"}</summary><a href="/media/defense-services.png"><Image unoptimized width={1087} height={351} src="/media/defense-services.png" alt={fr ? "Responsabilités des cinq microservices, diapositive 6" : "Responsibilities of the five microservices, slide 6"} loading="lazy"/></a></details>
            <a href="/media/defense-scheduling.pptx">{fr ? "Télécharger la présentation (PPTX)" : "Download the presentation (PPTX)"} <ArrowUpRight size={16}/></a>
          </div>
        </article>
        <article className="home-case home-case-feature">
          <div className="home-case-copy">
            <p className="home-case-category">3ds Max</p>
            <h3>Mystical Knights</h3>
            <p>{fr ? "J’ai réalisé ce court duel de chevaliers, de la modélisation et du rigging à l’animation et aux mouvements de caméra." : "I made this short knight duel, from modelling and rigging to animation and camera movement."}</p>
            <button onClick={() => ask(fr ? "Comment as-tu animé Mystical Knights ?" : "How did you animate Mystical Knights?")}>{fr ? "Parler du film" : "Ask about the film"} <ArrowUpRight size={16}/></button>
          </div>
          <div className="home-case-media"><video controls playsInline preload="none" aria-label="Mystical Knights" poster="/media/mystical-knights-poster.webp" src="/media/mystical-knights.mp4"/></div>
        </article>
        <article className="home-case home-case-feature">
          <div className="home-case-copy">
            <p className="home-case-category">Flutter · Dart · Android Studio · Lumi</p>
            <h3>{fr ? "Last Day · Prototype de chatbot mobile" : "Last Day · Mobile chatbot prototype"}</h3>
            <p>{fr ? "J’ai développé une application Android qui invite à poser ses intentions le matin et à revenir sur sa journée le soir avec Lumi, un compagnon conversationnel." : "I built an Android app for setting intentions in the morning and reflecting on the day with Lumi, a conversational companion."}</p>
            <a href="/media/last-day-project-report.docx">{fr ? "Télécharger le rapport (DOCX)" : "Download the project report (DOCX)"} <ArrowUpRight size={16}/></a>
            <button onClick={() => ask(fr ? "Comment fonctionne Lumi dans Last Day ?" : "How does Lumi work in Last Day?")}>{fr ? "Parler du projet" : "Ask about the project"} <ArrowUpRight size={16}/></button>
          </div>
          <div className="home-case-media"><video className="home-case-mobile-demo" controls playsInline preload="none" poster="/media/last-day-poster.webp" src="/media/last-day-demo.mp4" aria-label={fr ? "Démonstration de Last Day sur Android" : "Last Day Android app demo"}/></div>
        </article>
        {(fr ? [
          ["Gestion des interventions municipales","Angular · Spring Boot · MongoDB","Un portail citoyen de signalement et un tableau de bord qui aide à affecter les interventions selon les compétences et la disponibilité.","Saisir → Planifier → Suivre"],
          ["Omar’s Consciousness","React · TypeScript · RAG · Clef-flash","Un assistant bilingue qui consulte les documents de mes projets et affiche les références avec ses réponses.","Question → Documents → Réponse sourcée"],
        ] : [
          ["Municipal intervention management","Angular · Spring Boot · MongoDB","A citizen reporting portal and a dispatch dashboard that matches work to technicians by specialty and availability.","Log → Schedule → Track"],
          ["Omar’s Consciousness","React · TypeScript · RAG · Clef-flash","A bilingual assistant that searches my project documents and gives references with its answers.","Question → Project documents → Cited reply"],
        ]).map(([title, stack, description, flow]) => <article key={title} className="home-case home-case-feature">
          <div className="home-case-copy"><p className="home-case-category">{stack}</p><h3>{title}</h3><p>{description}</p>{title !== "Omar’s Consciousness" && <a href="/media/municipal-intervention-report.pdf" target="_blank" rel="noreferrer">{fr ? "Lire le rapport SGII (PDF)" : "Read the SGII report (PDF)"} <ArrowUpRight size={16}/></a>}<button onClick={() => ask(title === "Omar’s Consciousness" ? (fr ? "Quels projets puis-je découvrir ici ?" : "Which projects can I explore here?") : (fr ? "Explique ton projet " : "Tell me about your project ") + title)}>{fr ? "Parler du projet" : "Ask about the project"} <ArrowUpRight size={16}/></button></div>
          <ol className="home-case-flow">{flow.split(" → ").map(step => <li key={step}>{step}</li>)}</ol>
        </article>)}
      </div>
    </section>
  );
}
