/** The colors a part of the page can have, and the color of the line on it. */
const tones = {
  canvas: { page: "", line: "bg-line", ring: "border-line bg-canvas" },
  panel: { page: "bg-panel", line: "bg-line", ring: "border-line bg-panel" },
  sea: { page: "bg-sea text-on-sea", line: "bg-sun", ring: "border-sun bg-sea" },
  sun: { page: "bg-sun text-on-sun", line: "bg-on-sun", ring: "border-on-sun bg-sun" },
};

/**
 * One part of the home page: a stop on the line. The line is 6 pixels wide and
 * its center is 14 pixels from the left edge, so the 28 pixel ring sits on it.
 */
export function Section({
  id,
  title,
  tone = "canvas",
  last,
  children,
}: {
  id: string;
  title: string;
  tone?: keyof typeof tones;
  /** The line ends at this stop. */
  last?: boolean;
  children: React.ReactNode;
}) {
  const { page, line, ring } = tones[tone];
  return (
    <section id={id} aria-labelledby={`${id}-title`} className={page}>
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <div className="relative py-16 pl-12 sm:py-24 sm:pl-20">
          <span aria-hidden="true" className={`absolute top-0 left-[11px] w-1.5 ${line} ${last ? "h-20 sm:h-28" : "bottom-0"}`} />
          <span
            aria-hidden="true"
            className={`absolute top-[4.6rem] left-0 h-7 w-7 rounded-full border-[6px] sm:top-[6.75rem] ${ring}`}
          />
          <h2 id={`${id}-title`} className="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">
            {title}
          </h2>
          {children}
        </div>
      </div>
    </section>
  );
}
