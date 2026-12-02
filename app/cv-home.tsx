"use client";

import { useEffect, useRef, type CSSProperties } from "react";
import { Award, BriefcaseBusiness, Download, GraduationCap, Languages, Sparkles } from "lucide-react";

type Props = { fr: boolean };

export function CvHome({ fr }: Props) {
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const items = root.current?.querySelectorAll<HTMLElement>("[data-reveal]") ?? [];
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.16 },
    );
    items.forEach(item => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  const education = fr ? [
    ["2026–2027", "Hochschule Karlsruhe", "Échange en génie logiciel · Bourse Baden-Württemberg-STIPENDIUM"],
    ["2024–2027", "ISIMS — Université de Sfax", "Diplôme d’ingénieur en génie logiciel"],
    ["2022–2024", "Cycle préparatoire intégré", "Mathématiques, physique et informatique · Classement : 7/62"],
  ] : [
    ["2026–2027", "Hochschule Karlsruhe", "Software engineering exchange · Baden-Württemberg-STIPENDIUM scholarship"],
    ["2024–2027", "ISIMS — University of Sfax", "Software engineering engineering degree"],
    ["2022–2024", "Integrated preparatory cycle", "Mathematics, physics and computer science · Ranked 7/62"],
  ];

  const experiences = fr ? [
    ["2026", "Mercedes-Benz Sfax Silver Star", "Stagiaire Data & IA", "5 652", "références de pièces", "Consolidation de quatre exports ERP, prévision et classification, puis restitution dans un rapport Power BI de six pages."],
    ["2025", "Digital Research Center of Sfax (CRNS)", "Stagiaire IA", "YOLOv8", "et PyTorch", "Préparation et augmentation des images avec Roboflow, entraînement, évaluation et documentation des tests dans une démonstration Streamlit."],
  ] : [
    ["2026", "Mercedes-Benz Sfax Silver Star", "Data & AI intern", "5,652", "spare-part references", "Consolidated four ERP exports, explored forecasting and classification, then delivered a six-page Power BI report."],
    ["2025", "Digital Research Center of Sfax (CRNS)", "AI intern", "YOLOv8", "and PyTorch", "Prepared and augmented images with Roboflow, trained and evaluated models, and documented testing in a Streamlit demo."],
  ];

  const skills = fr ? [
    ["Langages", "Python · SQL · Java · JavaScript · TypeScript · Dart · C++11"],
    ["Data & BI", "Power BI · Excel · KNIME · ETL · Metabase · pandas · NumPy · PostgreSQL · MongoDB"],
    ["IA & LLM", "LLM · RAG · API OpenAI · Prompt engineering · PyTorch · YOLOv8 · Classification · Prévision"],
    ["Développement", "Spring Boot · React · Angular · Flutter · API REST · Microservices · JWT"],
    ["Outils", "Git · Docker · Maven · Vite · Roboflow · Figma"],
  ] : [
    ["Languages", "Python · SQL · Java · JavaScript · TypeScript · Dart · C++11"],
    ["Data & BI", "Power BI · Excel · KNIME · ETL · Metabase · pandas · NumPy · PostgreSQL · MongoDB"],
    ["AI & LLM", "LLM · RAG · OpenAI API · Prompt engineering · PyTorch · YOLOv8 · Classification · Forecasting"],
    ["Development", "Spring Boot · React · Angular · Flutter · REST APIs · Microservices · JWT"],
    ["Tools", "Git · Docker · Maven · Vite · Roboflow · Figma"],
  ];

  const certificates = [
    "Oracle — Generative AI Professional",
    "Oracle — AI Foundations Associate",
    "NVIDIA — LLM Prompt Engineering",
    "NVIDIA — Fundamentals of Deep Learning",
    "DAAD — AI & IoT Workshop",
    "Microsoft — AI Skills Fest 2026",
  ];

  return <div className="cv-home" ref={root}>
    <section className="cv-section cv-education" data-reveal>
      <div className="cv-kicker"><GraduationCap size={15}/><span>{fr ? "FORMATION" : "EDUCATION"}</span></div>
      <div className="cv-section-content">
        <h2>{fr ? "Un parcours entre Sfax et Karlsruhe." : "A path between Sfax and Karlsruhe."}</h2>
        <div className="cv-timeline">{education.map(([year, title, detail]) => <article key={year + title}><time>{year}</time><div><h3>{title}</h3><p>{detail}</p></div></article>)}</div>
      </div>
    </section>

    <section className="cv-section cv-experience" data-reveal>
      <div className="cv-kicker"><BriefcaseBusiness size={15}/><span>{fr ? "EXPÉRIENCES" : "EXPERIENCE"}</span></div>
      <div className="cv-section-content">
        <h2>{fr ? "De la donnée brute à une décision plus claire." : "From raw data to clearer decisions."}</h2>
        <div className="cv-experience-grid">{experiences.map(([year, company, role, metric, unit, detail]) => <article key={company}><span className="cv-year">{year}</span><p className="cv-role">{role}</p><h3>{company}</h3><div className="cv-metric"><strong>{metric}</strong><span>{unit}</span></div><p>{detail}</p></article>)}</div>
      </div>
    </section>

    <section className="cv-section cv-skills" data-reveal>
      <div className="cv-kicker"><Sparkles size={15}/><span>{fr ? "COMPÉTENCES" : "SKILLS"}</span></div>
      <div className="cv-section-content">
        <h2>{fr ? "Un langage commun entre produit, données et IA." : "A shared language across product, data and AI."}</h2>
        <div className="cv-skill-list">{skills.map(([title, values], index) => <article key={title} style={{ "--skill-index": index } as CSSProperties}><h3>{title}</h3><p>{values}</p></article>)}</div>
      </div>
    </section>

    <section className="cv-section cv-certificates" data-reveal>
      <div className="cv-kicker"><Award size={15}/><span>{fr ? "CERTIFICATIONS" : "CERTIFICATIONS"}</span></div>
      <div className="cv-section-content">
        <h2>{fr ? "Apprendre de façon structurée, puis mettre en pratique." : "Learn deliberately, then put it into practice."}</h2>
        <div className="cv-certificate-grid">{certificates.map((certificate, index) => <article key={certificate}><span>{String(index + 1).padStart(2, "0")}</span><p>{certificate}</p></article>)}</div>
        <a className="cv-certificate-bundle" href="/media/omar-alouche-certificates.pdf" target="_blank" rel="noreferrer">
          <Download size={19}/>
          <span><small>{fr ? "DOCUMENT PUBLIC" : "PUBLIC DOCUMENT"}</small><strong>{fr ? "Consulter le dossier complet des certificats" : "View the complete certificate bundle"}</strong></span>
        </a>
        <div className="cv-language-line"><Languages size={17}/><span>{fr ? "Langues" : "Languages"}</span><strong>{fr ? "Français C1 · Anglais C1 (TOEIC L&R 910/990) · Allemand B1 · Arabe natif" : "French C1 · English C1 (TOEIC L&R 910/990) · German B1 · Native Arabic"}</strong></div>
      </div>
    </section>
  </div>;
}
