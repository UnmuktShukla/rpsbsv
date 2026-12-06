import Link from "next/link";
import { bodoni_moda } from "../ui/fonts";

// The lines that scroll past. Each run of them is repeated so the loop has no gap.
const lines = ["Admissions open for 2027", "Nursery to Class 10", "Apply now"];

function Run({ hidden = false }: { hidden?: boolean }) {
  return (
    <span aria-hidden={hidden || undefined} className="marquee-run flex shrink-0 items-center">
      {[...lines, ...lines].map((line, i) => (
        <span key={i} className="flex items-center">
          <span className="px-5 sm:px-8 whitespace-nowrap">{line}</span>
          <span aria-hidden className="text-[0.6em] text-[#F7DF8C]/60">✦</span>
        </span>
      ))}
    </span>
  );
}

// A slim maroon band under the navbar announcing admissions. It scrolls slowly, stops while
// the pointer or keyboard focus is on it, and stays still for people who ask for less motion.
export default function AdmissionsMarquee() {
  return (
    <Link
      href="/admissions"
      aria-label="Admissions open for 2027, Nursery to Class 10. Apply now"
      className={`marquee group block overflow-hidden bg-[#8b282b] text-[#F7DF8C] border-y border-[#F7DF8C]/25 shadow-[0_6px_16px_-8px_rgba(40,12,14,0.6)] focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#F7DF8C] ${bodoni_moda.className}`}
    >
      <span className="marquee-track flex w-max py-2 sm:py-2.5 text-sm sm:text-base tracking-wide">
        <Run />
        <Run hidden />
      </span>
    </Link>
  );
}
