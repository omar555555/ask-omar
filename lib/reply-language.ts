import type { Lang } from './profile.ts';

const markers = {
  en: new Set('a about an and are best briefly can could describe did do does explain for from give have hello here how i in is it me of on please project show tell thanks the this to use used was were what when where which who why with would you your'.split(' ')),
  fr: new Set('a as au aux avec bonjour comment dans de des du elle en est et explique fait faites je la le les leur lui merci moi montre nous ou parle pas peux peut pour pourquoi qu que quel quelle quelles quels raconte ses sur ta te tes toi ton tu un une utilise utilises vous votre vos'.split(' ')),
};

function detect(text: string): Lang | undefined {
  const words = text.normalize('NFD').replace(/\p{M}/gu, '').toLowerCase().match(/[a-z]+/g) ?? [];
  let english = 0;
  let french = 0;
  for (const word of words) {
    if (markers.en.has(word) && !markers.fr.has(word)) english++;
    if (markers.fr.has(word) && !markers.en.has(word)) french++;
  }
  if (english === french) return /[àâçèéêëîïôùûüœ]/iu.test(text) ? 'fr' : undefined;
  return french > english ? 'fr' : 'en';
}

export function replyLanguage(question: string, history: string[] = [], fallback: Lang = 'en'): Lang {
  return detect(question) ?? [...history].reverse().map(detect).find(Boolean) ?? fallback;
}
