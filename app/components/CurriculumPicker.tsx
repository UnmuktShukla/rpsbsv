"use client";

import { useRef, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { bodoni_moda } from "../ui/fonts";
import type { ClassCurriculum } from "../academics/curriculum";

type CurriculumPickerProps = {
  classes: ClassCurriculum[];
};

// One paper colour per stage of school, tinted from the school's maroon and gold
const papers = ["#F3DEDA", "#F1E6C6", "#E7D8C6", "#F9F1E6"];

// One card per class in a row that scrolls sideways: swipe on a phone, use the arrows or a
// trackpad on a computer. The next card peeks in so it's clear there is more. The short index
// above jumps straight to a class, and marks the one at the start of the row.
export default function CurriculumPicker({ classes }: CurriculumPickerProps) {
  const stages: string[] = [];
  for (const c of classes) if (!stages.includes(c.stage)) stages.push(c.stage);
  const paperOf = (c: ClassCurriculum) => papers[stages.indexOf(c.stage) % papers.length];

  const rowRef = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  // While a jump is scrolling, keep the chosen class marked instead of the ones passing by
  const jumping = useRef<ReturnType<typeof setTimeout> | null>(null);
  const last = classes.length - 1;

  const cards = () => Array.from(rowRef.current?.children ?? []) as HTMLElement[];

  // The card whose left edge is closest to the start of the row
  const onScroll = () => {
    const row = rowRef.current;
    if (!row || jumping.current) return;
    const start = row.scrollLeft;
    let best = 0;
    cards().forEach((card, i) => {
      if (Math.abs(card.offsetLeft - row.offsetLeft - start) < Math.abs(cards()[best].offsetLeft - row.offsetLeft - start)) best = i;
    });
    // At the far end the last cards can't reach the start, so count the end as the last card
    if (start + row.clientWidth >= row.scrollWidth - 4) best = last;
    setActive(best);
  };

  const goTo = (index: number) => {
    const row = rowRef.current;
    const card = cards()[Math.min(last, Math.max(0, index))];
    if (!row || !card) return;
    setActive(Math.min(last, Math.max(0, index)));
    if (jumping.current) clearTimeout(jumping.current);
    jumping.current = setTimeout(() => (jumping.current = null), 700);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    row.scrollTo({ left: card.offsetLeft - row.offsetLeft - parseFloat(getComputedStyle(row).scrollPaddingLeft || "0"), behavior: reduce ? "auto" : "smooth" });
  };

  const arrow =
    "press grid h-10 w-10 place-items-center rounded-full border border-[#F7DF8C]/40 text-[#F7DF8C] transition-opacity hover:bg-[#F7DF8C]/10 disabled:opacity-30 disabled:hover:bg-transparent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#F7DF8C]";

  return (
    <div>
      {/* Class index and arrows */}
      <div className="flex items-center justify-between gap-6">
        <nav aria-label="Jump to a class" className="no-scrollbar -mx-2 flex overflow-x-auto text-sm sm:mx-0 sm:flex-wrap sm:gap-1">
          {classes.map((c, i) => (
            <button
              key={c.id}
              type="button"
              onClick={() => goTo(i)}
              aria-current={i === active ? "true" : undefined}
              className={`shrink-0 rounded-full px-2 sm:px-2.5 py-1 transition-colors focus-visible:outline-2 focus-visible:outline-[#F7DF8C] ${
                i === active ? "bg-[#F7DF8C] text-[#222222] font-semibold" : "text-[#f9f1e6]/70 hover:text-[#f9f1e6]"
              }`}
            >
              {c.label}
              {c.exam && <span aria-hidden className="ml-1 hidden sm:inline-block h-1.5 w-1.5 -translate-y-0.5 rounded-full bg-[#c0474b]" />}
            </button>
          ))}
        </nav>
        <div className="hidden sm:flex shrink-0 gap-2">
          <button type="button" aria-label="Previous class" onClick={() => goTo(active - 1)} disabled={active === 0} className={arrow}>
            <ChevronLeft size={20} />
          </button>
          <button type="button" aria-label="Next class" onClick={() => goTo(active + 1)} disabled={active === last} className={arrow}>
            <ChevronRight size={20} />
          </button>
        </div>
      </div>

      {/* The cards run to the edges of the screen so they slide in from beyond the content column */}
      <ul
        ref={rowRef}
        onScroll={onScroll}
        // On large screens the row runs to both edges of the window. --bleed is the distance from
        // the content column (max-w-6xl with 60px side padding, so 1032px wide) to the window edge.
        style={{ "--bleed": "max(3.75rem, calc(50vw - 516px))" } as React.CSSProperties}
        tabIndex={0}
        aria-label="Subjects by class"
        className="no-scrollbar mt-6 -mx-6 sm:-mx-10 lg:-mx-(--bleed) flex items-start snap-x snap-mandatory gap-4 overflow-x-auto scroll-px-6 sm:scroll-px-10 lg:scroll-px-(--bleed) px-6 sm:px-10 lg:px-(--bleed) pb-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7DF8C]"
      >
        {classes.map((c) => (
          <li
            key={c.id}
            style={{ backgroundColor: paperOf(c) }}
            className="folder-paper snap-start shrink-0 w-[80%] sm:w-[290px] flex flex-col rounded-2xl p-5 text-[#222222] shadow-[0_18px_36px_-18px_rgba(0,0,0,0.7)]"
          >
            {c.exam && (
              <p className="-mx-5 -mt-5 mb-4 rounded-t-2xl bg-[#8b282b] px-5 py-2 text-xs font-semibold tracking-wide text-[#F7DF8C]">
                {c.exam}
              </p>
            )}
            <p className="text-xs text-[#5e3536]">{c.stage}</p>
            <h3 className={`${bodoni_moda.className} mt-0.5 text-3xl font-bold leading-tight text-[#8b282b]`}>{c.name}</h3>

            <ul aria-label={`Subjects in ${c.name}`} className="mt-3 border-t border-[#5e3536]/20 pt-2">
              {c.subjects.map((s) => (
                <li key={s} className={`${bodoni_moda.className} py-0.5 text-base leading-snug`}>
                  {s}
                </li>
              ))}
            </ul>

            {c.note && (
              <p className="mt-auto pt-3 text-xs leading-relaxed text-[#5e3536] text-pretty">
                <span className="block border-l-2 border-[#8b282b]/60 pl-2.5">{c.note}</span>
              </p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
