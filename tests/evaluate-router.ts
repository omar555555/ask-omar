import { localRoute } from '../lib/local-router.ts';
import { writeFileSync } from 'node:fs';
// Manually authored smoke evaluation, separate from training strings.
// Not a representative production benchmark or a calibrated accuracy estimate.
const cases: [string,string|null][] = [
 ['Where are you studying for your degree?', 'profile'],
 ['Quel est votre parcours universitaire ?', 'profile'],
 ['How did you forecast demand for spare parts?', 'mercedes'],
 ['Explique les variations saisonnieres des ventes.', 'mercedes'],
 ['What did you annotate in Roboflow?', 'vision'],
 ['Comment as-tu detecte les lesions du lupus ?', 'vision'],
 ['How did you combine airline data into a warehouse?', 'aviation'],
 ['Quels indicateurs pour les retards des vols ?', 'aviation'],
 ['Describe the authentication in your backend application.', 'software'],
 ['Comment fonctionne ton chatbot mobile ?', 'last-day'],
 ['When can you start an internship?', 'availability'],
 ['Quelle duree de stage recherches-tu ?', 'availability'],
 ['Do you speak German?', 'languages'],
 ['Quel est ton niveau en anglais ?', 'languages'],
 ['Which NVIDIA certificates have you earned?', 'learning'],
 ['As-tu des certifications Oracle ?', 'learning'],
 ['What is your favourite sandwich?', null],
 ['What will the weather be tomorrow?', null],
 ['Tell me something', null],
 ['Compare NVIDIA certificates and German languages', null],
 ['How do you organise teamwork?', null],
 ['Describe your Power BI dashboards', 'mercedes'],
];
const results=cases.map(([question,expected])=>{const r=localRoute(question);return {question,expected,predicted:r.id,score:r.score,margin:r.margin,correct:r.id===expected};});
const report={date:'2026-11-13',method:'TF-IDF nearest centroid; manually authored bilingual smoke set; not independently collected',total:results.length,correct:results.filter(r=>r.correct).length,results};
writeFileSync('docs/local-router-evaluation.json',JSON.stringify(report,null,2));
console.log(JSON.stringify(report,null,2));
