export type Passage = { id: string; title: string; source: string; topic: string; text: string; asset?: string; keywords?: string };

const stop = new Set('the and for what how did does you your with from about tell are was les des une aux sur dans avec pour quel quelle quels quelles comment avez vous est sont ses ces que qui'.split(' '));
function terms(text: string) {
  const normalized = text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/([a-z])([A-Z][a-z])/g, '$1 $2');
  return new Set((normalized.toLowerCase().match(/[a-z0-9]+/g) ?? [])
    .filter(word => word.length > 2 && !stop.has(word))
    .map(word => word.length > 4 ? word.replace(/s$/, '') : word));
}

export function searchPassages(query: string, passages: Passage[], topic: string | null) {
  const words = [...terms(query)];
  const documents = passages.map(passage => ({ passage, terms: terms(`${passage.text} ${passage.keywords ?? ''}`) }));
  const weights = words.map(word => Math.log1p(documents.length / (1 + documents.filter(doc => doc.terms.has(word)).length)));
  return documents.map(({ passage, terms }) => {
    const matches = words.filter(word => terms.has(word)).length;
    const score = words.reduce((sum, word, i) => sum + (terms.has(word) ? weights[i] : 0), 0);
    return { passage, matches, score: score * (passage.topic === topic ? 1.25 : 1) };
  }).filter(item => (!topic || item.passage.topic === topic) &&
    (item.matches >= 2 || (item.matches === 1 && item.passage.topic === topic)))
    .sort((a, b) => b.score - a.score)
    .slice(0, 2).map(item => item.passage);
}
