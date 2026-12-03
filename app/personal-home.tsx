"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const photos = [
  { file: "microphone.webp", en: "Singing", fr: "Au micro", alt: "Omar singing into a microphone" },
  { file: "riverside.webp", en: "By the river", fr: "Au bord de l’eau", alt: "Black-and-white portrait of Omar by the river" },
  { file: "omar-suit-portrait.jpg", en: "Outdoor portrait", fr: "Portrait en extérieur", alt: "Omar outdoors in a dark suit" },
];

export function PersonalHome({ fr }: { fr: boolean }) {
  const [active, setActive] = useState(0);
  const move = (direction: number) => setActive(index => (index + direction + photos.length) % photos.length);
  const photo = photos[active];
  return (
    <section className="personal-home" id="about-omar" aria-labelledby="about-omar-title">
      <div className="personal-copy">
        <h2 id="about-omar-title">{fr ? "À propos de moi" : "About me"}</h2>
        <p>{fr
          ? "J’aime le cinéma, la musique, la poésie et le sport. Le cinéma me donne envie d’explorer différents points de vue. Chanter m’apprend à écouter et à sentir le rythme. La poésie me pousse à chercher les mots justes."
          : "I love cinema, music, poetry and sports. Films make me curious about how the same story can be told from different angles. Singing makes me listen closely and pay attention to timing. Poetry makes me think about which words really matter."}</p>
        <p>{fr
          ? "Le sport m’a appris à être régulier, même quand les progrès sont difficiles à voir. Je retrouve ces habitudes dans mon travail : essayer plusieurs façons de résoudre un problème, tester mes idées et revenir sur les détails jusqu’à ce que le résultat fonctionne."
          : "Sports taught me to show up consistently, even when progress is hard to see. I bring those habits to my work. I try different ways to solve a problem, test what I build and keep working on the details until it does what it needs to do."}</p>
        <div className="personal-thumbs" aria-label={fr ? "Choisir une photo" : "Choose a photo"}>
          {photos.map((item, index) => <button key={item.file} type="button" aria-pressed={active === index} aria-label={fr ? item.fr : item.en} onClick={() => setActive(index)}>
            <Image unoptimized src={"/media/" + item.file} alt="" loading="lazy" width="64" height="72"/>
          </button>)}
        </div>
      </div>
      <figure className="personal-gallery">
        <Image unoptimized key={photo.file} src={"/media/" + photo.file} alt={photo.alt} loading="lazy" width="960" height="1280"/>
        <figcaption>
          <span aria-live="polite">{fr ? photo.fr : photo.en} <span className="gallery-count">{active + 1} / {photos.length}</span></span>
          <div>
            <button type="button" onClick={() => move(-1)} aria-label={fr ? "Photo précédente" : "Previous photo"}><ArrowLeft size={18}/></button>
            <button type="button" onClick={() => move(1)} aria-label={fr ? "Photo suivante" : "Next photo"}><ArrowRight size={18}/></button>
          </div>
        </figcaption>
      </figure>
    </section>
  );
}
