import type { Dict } from "@/i18n/dictionaries/ru";

/* Коллаж первого экрана вместо маскота: бумажные карточки фирменных цветов,
   штамп-смайлик Бюро и рукописная подпись. Чисто декоративный (aria-hidden):
   смысл экрана — в заголовке и кнопках слева. Размеры текста — от ширины коллажа (cqw). */

type C = Dict["landing"]["collage"];

/** Штамп-смайлик: глаза — графитовая точка и рыжая «точка» Бюро, улыбка — надпись по дуге */
export function SmileStamp({ text, className, idSuffix = "" }: { text: string; className?: string; idSuffix?: string }) {
  const id = `smile-arc${idSuffix}`;
  return (
    <svg viewBox="0 0 200 200" className={className} aria-hidden="true" focusable="false">
      <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="3.2" />
      <circle cx="72" cy="78" r="9" fill="currentColor" />
      <circle cx="128" cy="78" r="9" fill="var(--color-coral)" />
      {/* дуга улыбки: слева направо по нижней части круга */}
      <path id={id} d="M 36 112 A 66 66 0 0 0 164 112" fill="none" />
      <text fill="currentColor" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13.5, letterSpacing: "0.14em", textTransform: "uppercase" }}>
        <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
          {text}
        </textPath>
      </text>
    </svg>
  );
}

const card = "absolute overflow-hidden shadow-[0_28px_44px_-26px_rgb(41_41_36/0.55),0_2px_4px_rgb(41_41_36/0.06)]";

/** Зерно бумаги внутри карточки */
const Paper = () => <span className="pointer-events-none absolute inset-0 bg-[url('/noise.png')] bg-[length:128px_128px] opacity-35 mix-blend-multiply" />;

export function HeroCollage({ t }: { t: C }) {
  return (
    <div aria-hidden="true" className="@container relative aspect-[10/11] w-full select-none">
      {/* большой лист бумаги с тонкой линией */}
      <div className={`${card} top-[10%] right-0 left-[24%] h-[66%] rounded-[3px] bg-[#f9f6f0]`}>
        <Paper />
        <svg viewBox="0 0 100 70" preserveAspectRatio="none" className="absolute inset-0 size-full text-sky-ink/60">
          <path d="M-2 44 C 18 40, 30 47, 46 52 S 78 58, 104 49" fill="none" stroke="currentColor" strokeWidth="0.35" vectorEffect="non-scaling-stroke" />
        </svg>
      </div>

      {/* голубая карточка: концепция */}
      <div className={`${card} top-[2%] left-[33%] grid h-[30%] w-[19%] -rotate-1 place-items-center rounded-[3px] bg-sky px-[2.2cqw]`}>
        <Paper />
        <p className="text-center text-[1.75cqw] leading-[1.6] tracking-[0.05em] text-white">{t.note}</p>
      </div>

      {/* серо-бежевая карточка: штамп и подпись */}
      <div className={`${card} top-[22%] left-0 flex h-[48%] w-[38%] rotate-[-1.5deg] flex-col rounded-[3px] bg-greige p-[3.4cqw]`}>
        <Paper />
        <SmileStamp text={t.stamp} className="mx-auto w-[80%] text-ink" />
        <p className="t-script mt-auto ml-auto max-w-[80%] -rotate-[8deg] text-right text-[3.3cqw] whitespace-pre-line text-ink/85">{t.signature}</p>
      </div>

      {/* рыжая карточка: бюро & вы */}
      <div className={`${card} bottom-[2%] left-[24%] grid h-[25%] w-[44%] rotate-[0.8deg] place-items-center rounded-[3px] bg-coral`}>
        <Paper />
        <p className="font-serif text-[5.2cqw] leading-none text-ink">
          <span className="italic">{t.duo.split("&")[0]}</span>
          <span className="font-semibold">&amp;{t.duo.split("&")[1]}</span>
        </p>
      </div>

      {/* мятная карточка: приветствие */}
      <div className={`${card} right-[1%] bottom-[10%] flex h-[30%] w-[33%] rotate-[1.2deg] flex-col justify-center rounded-[3px] bg-mint px-[3.4cqw]`}>
        <Paper />
        {t.hello.map((h) => (
          <p key={h} className="font-serif text-[5cqw] leading-[1.08] font-semibold text-mint-ink">
            {h}
          </p>
        ))}
      </div>

      {/* мягкий дневной свет: размытые диагональные «тени от окна», без жёстких краёв */}
      <div className="pointer-events-none absolute inset-0">
        <span className="absolute top-[-8%] left-[38%] h-[120%] w-[10%] rotate-[24deg] bg-ink/[0.06] blur-2xl" />
        <span className="absolute top-[-8%] left-[62%] h-[120%] w-[6%] rotate-[24deg] bg-ink/[0.05] blur-2xl" />
      </div>
    </div>
  );
}
