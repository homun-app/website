/**
 * One card of "The agent keeps going. You decide.": a real screen of the app, and over it a
 * two second scene that acts out the title. The movement is in styles/totum-uses.css; what
 * starts it is in lib/totum-uses.ts. The scene is decoration: the words are in the card.
 */
import { Check } from "lucide-react";
import { TOTUM_COPY, type Lang } from "@/data/totum-content";

type Item = (typeof TOTUM_COPY)[Lang]["uses"]["items"][number];

const SPARKS = Array.from({ length: 10 }, (_, i) => i);
const FOOD = ["🍅", "🧀", "🥕", "🥚", "🍋"];

function Scene({ image, lang }: { image: Item["image"]; lang: Lang }) {
  const words = TOTUM_COPY[lang].uses.scene;
  switch (image) {
    case "permission":
      return <span className="tu-sticker tu-stamp"><Check strokeWidth={3} />{words.approved}</span>;
    case "question":
      return <>{FOOD.map((food, i) => <span className={`tu-food tu-food-${i + 1}`} key={food}>{food}</span>)}</>;
    case "result":
      return (
        <>
          {[1, 2, 3].map((i) => <span className={`tu-photo tu-photo-${i}`} key={i}><i /></span>)}
          <span className="tu-sticker tu-time"><s>4 s</s><b>&lt; 1 s</b></span>
        </>
      );
    case "flip":
      return <><span className="tu-wave tu-wave-l" /><span className="tu-wave tu-wave-r" /></>;
  }
}

export function TotumUseCard({ item, lang }: { item: Item; lang: Lang }) {
  const flip = item.image === "flip";
  const approves = flip || item.image === "permission";
  return (
    <article className={`tu-card tu-${item.image}`} data-totum-use>
      <div className="tu-stage">
        <div className="tu-phone">
          <div className="tu-screen">
            <img alt={item.alt} height={flip ? 736 : 1488} loading="lazy" src={`/totum/app/${item.image}-${lang}.webp`} width={flip ? 666 : 750} />
            {flip && <span aria-hidden="true" className="tu-frame" />}
            {approves && <span aria-hidden="true" className="tu-press"><Check strokeWidth={3} /></span>}
            {item.image === "question" && <span aria-hidden="true" className="tu-press" />}
          </div>
          <div aria-hidden="true" className="tu-scene">
            <Scene image={item.image} lang={lang} />
            {approves && <span className="tu-sparks">{SPARKS.map((i) => <i key={i} style={{ rotate: `${i * 36}deg` }} />)}</span>}
            {item.image !== "result" && <span className="tu-finger" />}
          </div>
        </div>
      </div>
      <h3 className="mt-5 text-xl font-semibold text-foreground">{item.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{item.text}</p>
    </article>
  );
}
