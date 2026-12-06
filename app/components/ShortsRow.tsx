import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { bodoni_moda } from "../ui/fonts";
import ChannelShort from "./ChannelShort";
import { channelUrl } from "@/lib/youtube";

// A row of Shorts from the school's YouTube channel, a different mix on every visit.
// Four across on laptops; on phones and tablets the row swipes sideways.
export default function ShortsRow({ ids, count = 4 }: { ids: string[]; count?: number }) {
  if (ids.length === 0) return null;
  const slots = Array.from({ length: Math.min(count, ids.length) }, (_, i) => i);

  return (
    <section className="relative mb-16 lg:mb-24 px-5 sm:px-8 lg:px-15">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-end gap-4">
        <div>
          <p className="text-sm mb-3 tracking-widest">ON OUR CHANNEL</p>
          <h2 className={`${bodoni_moda.className} text-3xl sm:text-4xl text-[#8b282b] font-medium`}>Moments from School</h2>
        </div>
        <Link href={channelUrl} target="_blank" rel="noopener noreferrer" className="group flex flex-row items-center gap-2">
          <span className="grow-underline">Watch on YouTube</span>
          <ArrowRight className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" />
        </Link>
      </div>

      <ul className="no-scrollbar -mx-5 sm:-mx-8 lg:mx-0 mt-10 lg:mt-14 flex snap-x snap-mandatory gap-4 sm:gap-5 lg:gap-6 overflow-x-auto px-5 sm:px-8 lg:px-0 pb-2 lg:justify-between lg:overflow-visible">
        {slots.map((slot) => (
          <li key={slot} className="w-[44%] sm:w-[30%] lg:w-[23%] shrink-0 snap-start">
            <ChannelShort ids={ids} slot={slot} className="w-full" label={`School video ${slot + 1} of ${slots.length}`} />
          </li>
        ))}
      </ul>
    </section>
  );
}
