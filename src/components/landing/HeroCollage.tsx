import type { Dict } from "@/i18n/dictionaries/ru";
import { SmileStamp } from "../ui/SmileStamp";

export { SmileStamp };

/* Коллаж первого экрана вместо маскота: бумажные карточки фирменных цветов,
   штамп-смайлик Бюро и рукописная подпись. Чисто декоративный (aria-hidden):
   смысл экрана — в заголовке и кнопках слева. Размеры текста — от ширины коллажа (cqw). */

type C = Dict["landing"]["collage"];

const card = "absolute overflow-hidden shadow-[0_28px_44px_-26px_rgb(41_41_36/0.55),0_2px_4px_rgb(41_41_36/0.06)]";

/** Зерно бумаги внутри карточки */
const Paper = () => <span className="pointer-events-none absolute inset-0 bg-[url('/noise.png')] bg-[length:128px_128px] opacity-35 mix-blend-multiply" />;

/** Стикер-факт: от руки, маркером — крупно и подпись помельче; строки чуть «гуляют» */
function Fact({ f, className, tilt = -2 }: { f: readonly string[]; className: string; tilt?: number }) {
  return (
    <div className={`${card} flex flex-col justify-end rounded-[3px] p-[3cqw] ${className}`}>
      <Paper />
      <p className="relative font-hand text-[6.4cqw] leading-[0.92] font-semibold [text-wrap:balance]" style={{ transform: `rotate(${tilt}deg)`, transformOrigin: "left bottom" }}>
        {f[0]}
      </p>
      <p className="relative mt-[0.9cqw] ml-[0.6cqw] font-hand text-[3cqw] leading-[1.05] font-medium hyphens-auto opacity-90" style={{ transform: `rotate(${tilt * 0.6 + 1}deg)`, transformOrigin: "left top" }}>
        {f[1]}
      </p>
    </div>
  );
}

export function HeroCollage({ t }: { t: C }) {
  return (
    <div aria-hidden="true" className="@container relative aspect-[10/11] w-full select-none">
      {/* большой лист бумаги с тонкой линией и концепцией */}
      <div className={`${card} top-[10%] right-0 left-[24%] h-[66%] rounded-[3px] bg-[#f9f6f0]`}>
        <Paper />
        <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="absolute inset-0 size-full text-sky-ink/60">
          <path d="M-2 44 C 18 40, 30 47, 46 52 S 78 58, 104 49" fill="none" stroke="currentColor" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
        </svg>
        <p className="absolute top-[14%] right-[6%] w-[34%] text-right font-serif text-[2.5cqw] leading-[1.35] text-ink/80 italic">{t.note}</p>
      </div>

      {/* серо-бежевая карточка: штамп и подпись */}
      <div className={`${card} top-[22%] left-0 flex h-[48%] w-[38%] rotate-[-1.5deg] flex-col rounded-[3px] bg-greige p-[3.4cqw]`}>
        <Paper />
        <SmileStamp text={t.stamp} className="relative mx-auto w-[80%] text-ink" />
        <p className="t-script relative mt-auto ml-auto max-w-[80%] -rotate-[8deg] text-right text-[3.3cqw] whitespace-pre-line text-ink/85">{t.signature}</p>
      </div>

      {/* голубой стикер: опыт */}
      <Fact f={t.facts[0]} tilt={-3} className="top-[1%] left-[38%] h-[30%] w-[25%] -rotate-1 bg-sky text-ink" />

      {/* рыжий стикер: под ключ */}
      <Fact f={t.facts[1]} tilt={-1.5} className="bottom-[2%] left-[24%] h-[25%] w-[44%] rotate-[0.8deg] bg-coral text-ink" />

      {/* мятный стикер: по всему миру */}
      <Fact f={t.facts[2]} tilt={-2.5} className="right-[1%] bottom-[10%] h-[30%] w-[33%] rotate-[1.2deg] bg-mint text-mint-ink" />

      {/* мягкий дневной свет: размытые диагональные «тени от окна», без жёстких краёв */}
      <div className="pointer-events-none absolute inset-0">
        <span className="absolute top-[-8%] left-[38%] h-[120%] w-[10%] rotate-[24deg] bg-ink/[0.06] blur-2xl" />
        <span className="absolute top-[-8%] left-[62%] h-[120%] w-[6%] rotate-[24deg] bg-ink/[0.05] blur-2xl" />
      </div>
    </div>
  );
}
