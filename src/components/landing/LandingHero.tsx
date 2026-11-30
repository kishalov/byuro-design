import type { Locale } from "@/i18n/config";
import type { Dict } from "@/i18n/dictionaries/ru";
import type { FormDict } from "../forms/LeadForm";
import { HeroCollage, SmileStamp } from "./HeroCollage";
import { LeadDialog } from "../forms/LeadDialog";
import { anchors, lp } from "@/i18n/paths";
import { ButtonLink } from "../ui/Button";
import { TelegramLink } from "../ui/TelegramLink";

/* Первый экран лендинга: кто мы и что делаем — в одном заголовке,
   главное действие — оставить заявку, рядом — расчёт стоимости и Telegram и короткие факты.
   Справа — бумажный коллаж со штампом-смайликом (вместо маскота), на мобильном — только штамп.
   Заголовок — засечки, выделенная часть — курсивом; рыжая — только «точка». */
export function LandingHero({ locale, t, cta, tg, contact, form }: { locale: Locale; t: Dict["landing"]; cta: Dict["cta"]; tg: string; contact: Dict["contact"]; form: FormDict }) {
  const at = t.title.indexOf(t.mark);
  const before = at >= 0 ? t.title.slice(0, at) : t.title;
  const mark = at >= 0 ? t.mark : "";
  const after = at >= 0 ? t.title.slice(at + t.mark.length) : "";
  // последнее слово отделяем, чтобы точка не переносилась на отдельную строку
  const split = (x: string) => {
    const i = x.trimEnd().lastIndexOf(" ");
    return i < 0 ? ["", x] : [x.slice(0, i + 1), x.slice(i + 1)];
  };
  const [markHead, markTail] = split(mark);
  const [afterHead, afterTail] = split(after);
  const dot = <span aria-hidden="true" className="ml-[0.06em] inline-block size-[0.2em] rounded-full bg-coral align-baseline" />;
  return (
    <section id="hero" aria-labelledby="hero-title" className="hero relative overflow-hidden">
      {/* «стена» в полоску за коллажем, слева — спокойный однотонный фон под текстом */}
      <div aria-hidden="true" className="stripes pointer-events-none absolute inset-y-0 right-0 hidden w-[44%] bg-moss-30/45 lg:block" />
      <div className="wrap relative grid min-h-[calc(100svh-var(--header-h))] items-center gap-y-8 py-8 sm:py-12 lg:grid-cols-12 lg:gap-x-10 lg:py-10">
        <div className="relative z-10 lg:col-span-7">
          <p className="t-label flex items-center gap-2 text-stone-ink">
            <span className="size-2 rounded-full bg-coral" aria-hidden="true" />
            {t.eyebrow}
          </p>

          <h1 id="hero-title" className="t-display mt-5 !text-[calc(clamp(2.6rem,11vw,5rem)*var(--hs,1))] [text-wrap:balance] sm:mt-7 lg:!text-[calc(clamp(3.2rem,5.3vw,5.6rem)*var(--hs,1))]">
            {before}
            {/* выделение может переноситься по словам (длинные фразы на узких экранах),
                а последнее слово всегда держит при себе фирменную точку */}
            {mark && (
              <span className="font-[500] italic">
                {markHead}
                {!after && <span className="whitespace-nowrap">{markTail}{dot}</span>}
                {after && markTail}
              </span>
            )}
            {after && (
              <>
                {afterHead}
                <span className="whitespace-nowrap">{afterTail}{dot}</span>
              </>
            )}
            {!mark && dot}
          </h1>

          <p className="t-lead mt-5 max-w-[38rem] text-ink/85 sm:mt-6">{t.lead}</p>

          {/* Чипсы с услугами убраны — перечень уже есть в заголовке и подзаголовке:
          <ul className="mt-5 flex flex-wrap gap-2" aria-label={t.eyebrow}>
            {t.chips.map((c) => (
              <li key={c} className="rounded-pill border-2 border-ink/15 bg-white/70 px-3.5 py-1.5 text-[15px] font-medium">
                {c}
              </li>
            ))}
          </ul> */}

          {/* Одна главная кнопка (как в шапке) — заявка; расчёт стоимости — второстепенная, Telegram — ссылкой */}
          <div id="hero-ctas" className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
            <LeadDialog locale={locale} label={cta.lead} close={cta.close} contact={contact} form={form} />
            <ButtonLink href={lp(locale, anchors.calculator)} variant="outline" icon={null}>
              {cta.calc}
            </ButtonLink>
          </div>
          <TelegramLink variant="inline" label={tg} className="mt-4" />

          {/* Мобильный: факты о студии — три маленьких бумажных стикера в ряд (на десктопе они в коллаже справа) */}
          <ul className="relative mt-12 grid grid-cols-[1.2fr_1fr_1fr] gap-2.5 sm:hidden">
            {t.collage.facts.map((f, i) => (
              <li
                key={f[0]}
                className={[
                  "relative flex min-h-[92px] flex-col justify-end overflow-hidden rounded-[3px] p-2.5 shadow-[0_16px_26px_-18px_rgb(41_41_36/0.6),0_1px_3px_rgb(41_41_36/0.06)]",
                  ["-rotate-[1.5deg] bg-sky text-ink", "rotate-[0.8deg] bg-coral text-ink", "-rotate-[0.6deg] bg-mint text-mint-ink"][i % 3],
                ].join(" ")}
              >
                <span aria-hidden="true" className="pointer-events-none absolute inset-0 bg-[url('/noise.png')] bg-[length:128px_128px] opacity-35 mix-blend-multiply" />
                <span className="relative block origin-bottom-left font-hand text-[24px] leading-[0.92] font-semibold [text-wrap:balance]" style={{ transform: `rotate(${[-3, -1.5, -2.5][i % 3]}deg)` }}>
                  {f[0]}
                </span>
                <span className="relative mt-1 block origin-top-left font-hand text-[15px] leading-[1.05] font-medium hyphens-auto opacity-90" style={{ transform: `rotate(${[-0.8, 0.2, -0.5][i % 3]}deg)` }}>
                  {f[1]}
                </span>
              </li>
            ))}
            {/* штамп-смайлик внахлёст на угол стикеров — как в коллаже на десктопе */}
            <li aria-hidden="true" className="pointer-events-none absolute -top-[52px] -right-2 w-[56px] rotate-[8deg]">
              <SmileStamp text={t.collage.stamp} idSuffix="-m" className="w-full text-ink" />
            </li>
          </ul>

          {/* Ряд фактов (8+ лет, 1 команда, N кейсов) убран с первого экрана — рябил;
              опыт теперь в подзаголовке «Наших работ». Тексты остались в landing.facts. */}
        </div>

        <div aria-hidden="true" className="relative mx-auto hidden w-full max-w-[34rem] sm:block lg:col-span-5 lg:max-w-[min(100%,calc((100svh-var(--header-h)-4rem)*0.91))]">
          <HeroCollage t={t.collage} />
        </div>
      </div>
    </section>
  );
}
