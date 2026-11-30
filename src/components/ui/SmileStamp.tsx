/* Штамп-смайлик Бюро — фирменный знак вместо маскота.
   Глаза: графитовая точка и рыжая «точка» Бюро. Рот — надпись по дуге (улыбка)
   или просто линия; mood="sad" — перевёрнутая дуга (для ошибок и 404). */

type Mood = "happy" | "sad";

const MOUTH: Record<Mood, { text: string; line: string }> = {
  // улыбка: нижняя дуга слева направо (текст стоит прямо)
  happy: { text: "M 36 112 A 66 66 0 0 0 164 112", line: "M 62 118 Q 100 152 138 118" },
  // грусть: дуга через верх (текст тоже прямой), ниже глаз
  sad: { text: "M 46 162 A 62 62 0 0 1 154 162", line: "M 64 144 Q 100 112 136 144" },
};

export function SmileStamp({ text, mood = "happy", className, idSuffix = "", title }: { text?: string; mood?: Mood; className?: string; idSuffix?: string; title?: string }) {
  const id = `smile-${mood}${idSuffix}`;
  const m = MOUTH[mood];
  return (
    <svg viewBox="0 0 200 200" className={className} role={title ? "img" : undefined} aria-hidden={title ? undefined : true} aria-label={title} focusable="false">
      <circle cx="100" cy="100" r="92" fill="none" stroke="currentColor" strokeWidth="3.2" />
      <circle cx="72" cy={mood === "sad" ? 84 : 78} r="9" fill="currentColor" />
      <circle cx="128" cy={mood === "sad" ? 84 : 78} r="9" fill="var(--color-coral)" />
      {text ? (
        <>
          <path id={id} d={m.text} fill="none" />
          <text fill="currentColor" style={{ fontFamily: "var(--font-display)", fontWeight: 700, fontSize: 13.5, letterSpacing: "0.14em", textTransform: "uppercase" }}>
            <textPath href={`#${id}`} startOffset="50%" textAnchor="middle">
              {text}
            </textPath>
          </text>
        </>
      ) : (
        <path d={m.line} fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" />
      )}
    </svg>
  );
}
