// A small bilingual TF-IDF nearest-centroid classifier, not TypeSafe Jev.
// Scores are cosine similarities, not calibrated probabilities.
export const training: Record<string, string[]> = {
 profile: ['education university degree software engineering studies background', 'formation universite ecole diplome ingenieur etudes parcours', 'ISIMS HKA Karlsruhe exchange Allemagne'],
 mercedes: ['Mercedes spare parts inventory stock sales forecasting prediction Power BI ERP', 'pieces rechange stocks ventes prevision saisonniere trimestre rapport tableaux bord', 'independent project automotive classification pandas Python'],
 vision: ['computer vision skin lesions lupus image detection YOLOv8 PyTorch Roboflow', 'vision ordinateur lesions peau lupus images annotation augmentation detection', 'CRNS research Kaggle training evaluation Streamlit recherche entrainement'],
 aviation: ['airline aviation flight delays passengers revenue KNIME PostgreSQL Metabase SQL ETL warehouse', 'aerien vols retards passagers revenus entrepot donnees schema etoile indicateurs', 'heterogeneous sources Excel CSV JSON Access pipeline integration KPI'],
 software: ['software backend frontend API REST JWT Angular Spring Boot MongoDB municipal intervention', 'application logiciel developpement interfaces programmation authentification municipal intervention'],
 animation: ['3d 3ds max animation rigging keyframes modelling duel knights chevaliers mystical'],
 defenses: ['microservices soutenances react rooms reservations salles creneaux'],
 'last-day': ['Last Day Lumi morning intentions evening reflection journaling Flutter Android Studio Gemini OpenAI chatbot mobile prototype', 'Last Day Lumi intentions matin bilan soir journal compagnon Gemini prototype chatbot mobile application conversationnelle'],
 availability: ['available availability internship start date duration months March', 'disponible disponibilite stage debut commencer date duree mois mars PFE'],
 languages: ['languages English French German Arabic speak fluent', 'langues anglais francais allemand arabe parler niveau'],
 learning: ['certificates certification NVIDIA Oracle DAAD workshop training courses', 'certificats certifications atelier formations complementaires apprentissage']
};
const stop = new Set('the a an and or of in to is are your you me tell about what how did do can for with i on le la les des du de un une et ou en au aux mon ton votre vous moi parle parler quel quelle comment est as tu sur dans pour projet project projects travail work'.split(' '));
const words = (s:string) => s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().match(/[a-z0-9]+/g)?.filter(w=>w.length>1&&!stop.has(w)) || [];
const docs = Object.entries(training).map(([id,examples])=>({id,tokens:words(examples.join(' '))}));
const vocabulary = [...new Set(docs.flatMap(d=>d.tokens))];
const idf = new Map(vocabulary.map(w=>[w,Math.log((1+docs.length)/(1+docs.filter(d=>d.tokens.includes(w)).length))+1]));
function vector(tokens:string[]) {
 const counts=new Map<string,number>();
 for(const w of tokens) if(idf.has(w)) counts.set(w,(counts.get(w)||0)+1);
 const weighted=new Map([...counts].map(([w,n])=>[w,(1+Math.log(n))*idf.get(w)!]));
 const norm=Math.sqrt([...weighted.values()].reduce((sum,n)=>sum+n*n,0));
 return new Map([...weighted].map(([w,n])=>[w,n/(norm||1)]));
}
const centroids=docs.map(d=>({id:d.id,vector:vector(d.tokens)}));
export function localRoute(query:string) {
 const queryVector=vector(words(query));
 const candidates=centroids.map(c=>({id:c.id,score:[...queryVector].reduce((sum,[w,n])=>sum+n*(c.vector.get(w)||0),0)})).sort((a,b)=>b.score-a.score);
 const top=candidates[0], margin=top.score-candidates[1].score;
 const accepted=top.score>=0.15 && margin>=0.05;
 return {provider:'Local TF-IDF · Jev-inspired',id:accepted?top.id:null,confidence:null,score:top.score,margin,candidates,abstained:!accepted};
}
