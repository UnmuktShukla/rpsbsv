import type { Metadata } from "next";
import Link from "next/link";
import { bodoni_moda, tiro_devanagari } from "../ui/fonts";
import CamoTorchSection from "../components/CamoTorchSection";
import CurriculumPicker from "../components/CurriculumPicker";
import { curriculum } from "./curriculum";
import camoBg from "@/public/camo-bg.png";
import camoBanner from "@/public/camo-banner.png";

export const metadata: Metadata = {
  title: "Academics | RPS Bal Sainik Vidyalaya",
  description:
    "A co-educational CBSE school from Nursery to Class 8 that prepares children for the Sainik School and RIMC entrance exams, the first steps towards the National Defence Academy.",
};

// The page is built around one question parents ask: how does my child get to a Sainik
// School, RIMC and, one day, the NDA? Everything else on the page supports that answer.

// The road, in the order a child meets it. This really is a sequence, so it is drawn as a route.
const route = [
  {
    when: "Nursery to Class 4",
    title: "Foundations at RPS",
    body: "Reading, mathematics and the habits of a disciplined day, built early.",
  },
  {
    when: "In Class 5",
    title: "Sainik School entrance",
    body: "For a place in Class 6 at a Sainik School.",
  },
  {
    when: "In Class 7",
    title: "RIMC entrance",
    body: "For a place in Class 8 at the Rashtriya Indian Military College, Dehradun.",
  },
  {
    when: "In Class 8",
    title: "Sainik School entrance",
    body: "A second way in, for a place in Class 9.",
  },
  {
    when: "After Class 12",
    title: "National Defence Academy",
    body: "Where future officers of the Army, Navy and Air Force begin their training.",
  },
];

// TODO(school): check these against each year's official notification (NTA for Sainik Schools,
// RIMC Dehradun, UPSC for NDA) before every admission season.
const exams = [
  {
    name: "Sainik School entrance",
    joins: "Class 6 or Class 9",
    sat: "In Class 5 or Class 8",
    papers:
      "For Class 6: mathematics, intelligence, language and general knowledge. For Class 9: mathematics, intelligence, English, general science and social science.",
    by: "The National Testing Agency, as the All India Sainik Schools Entrance Exam (AISSEE).",
  },
  {
    name: "RIMC entrance",
    joins: "Class 8 at RIMC, Dehradun",
    sat: "In Class 7",
    papers: "Written papers in English, mathematics and general knowledge, then an interview and a medical.",
    by: "Rashtriya Indian Military College, twice a year.",
  },
  {
    name: "NDA entrance",
    joins: "The National Defence Academy",
    sat: "In or after Class 12",
    papers: "Mathematics and a general ability test, then the Services Selection Board interview.",
    by: "UPSC, twice a year.",
  },
];

// What the school does about it. Kept to what the school actually offers.
const preparation = [
  {
    title: "Exam papers, in school",
    body: "Students prepare for the entrance papers alongside the CBSE syllabus, so nothing in their regular studies is given up for it.",
  },
  {
    title: "A day with an army rhythm",
    body: "Routine, neat work and punctuality are part of every school day, the same habits Sainik Schools and RIMC are built on.",
  },
  {
    title: "Fit enough for the field",
    body: "Sport is part of school life for every child, building the fitness and team spirit these schools look for.",
  },
  {
    title: "Ready to face an interview",
    body: "RIMC and the NDA both interview their candidates. Children here learn early to speak up, stand straight and answer with confidence.",
  },
];

// The school years themselves, shown after the road so parents see where each stage leads.
const stages = [
  {
    classes: "Nursery, LKG and UKG",
    name: "The early years",
    body: "A child's first school days should be happy ones. Little ones learn through play and begin to enjoy the small routines of a school day.",
  },
  {
    classes: "Classes 1 to 3",
    name: "First steps",
    body: "Reading, writing and numbers become firm foundations, the base every entrance paper later builds on.",
  },
  {
    classes: "Classes 4 and 5",
    name: "Building up",
    body: "Lessons go deeper across every CBSE subject. Children aiming for a Sainik School in Class 6 sit its entrance exam in Class 5.",
  },
  {
    classes: "Classes 6 to 8",
    name: "The entrance years",
    body: "Students sit the RIMC entrance in Class 7 and the Sainik School entrance for Class 9 in Class 8, alongside the CBSE syllabus.",
  },
];

export default function Page() {
  return (
    <main className="bg-[#222222]">
      {/* Opening */}
      <CamoTorchSection imageSrc={camoBg} torchSize={340}>
        <div className="px-6 sm:px-10 lg:px-15 pt-36 sm:pt-44 lg:pt-48 pb-16 sm:pb-24 max-w-6xl mx-auto">
          <p lang="hi" style={{ '--i': 0 } as React.CSSProperties} className={`reveal ${tiro_devanagari.className} text-3xl sm:text-4xl text-[#F7DF8C] mb-6`}>
            शिक्षा
          </p>
          <h1
            style={{ '--i': 1 } as React.CSSProperties}
            className={`reveal ${bodoni_moda.className} text-[2.5rem] sm:text-6xl lg:text-7xl leading-[1.05] text-[#f9f1e6] max-w-4xl text-balance`}
          >
            The road to Sainik School, RIMC and the NDA starts here.
          </h1>
          <p style={{ '--i': 2 } as React.CSSProperties} className="reveal mt-8 max-w-2xl text-lg sm:text-xl leading-relaxed text-[#f9f1e6]/80 font-light text-pretty">
            RPS Bal Sainik Vidyalaya is a co-educational CBSE school from Nursery
            to Class 8. Alongside the CBSE syllabus, we prepare boys and girls for
            the Sainik School and RIMC entrance exams, the schools that send
            many of their students on to the National Defence Academy.
          </p>
          <div style={{ '--i': 3 } as React.CSSProperties} className="reveal mt-10 flex flex-col sm:flex-row gap-3 sm:gap-5">
            <Link
              href="/admissions"
              className="press w-full max-w-xs sm:w-auto text-center bg-linear-180 from-[#8b282b] to-[#812820] px-6 py-3 text-[#faf3ed] rounded-[8px] text-base sm:text-lg hover:shadow-[0_4px_14px_rgba(0,0,0,0.5)] transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7DF8C]"
            >
              See admissions
            </Link>
            <a
              href="#road"
              className="grow-underline w-fit self-center sm:self-auto py-3 text-base sm:text-lg text-[#F7DF8C]"
            >
              See the road ahead
            </a>
          </div>
        </div>
      </CamoTorchSection>

      {/* The road */}
      <section id="road" aria-labelledby="road-title" className="scroll-mt-24 bg-[#f9f1e6] text-[#222222]">
        <div className="px-6 sm:px-10 lg:px-15 py-20 sm:py-28 max-w-6xl mx-auto">
          <h2
            id="road-title"
            className={`${bodoni_moda.className} text-4xl sm:text-5xl leading-tight text-[#8b282b] max-w-3xl text-balance`}
          >
            The road ahead
          </h2>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#2b2224] text-pretty">
            Each step opens the next. A child who starts with us in Nursery
            can sit three entrance exams before leaving in Class 8.
          </p>

          {/* Down the page on phones, across it on large screens */}
          <ol className="mt-14 grid grid-cols-1 lg:grid-cols-5 gap-0 lg:gap-6">
            {route.map((step, i) => {
              const last = i === route.length - 1;
              return (
                <li key={step.title + step.when} className="relative pl-10 pb-10 lg:pl-0 lg:pb-0 lg:pt-12 last:pb-0">
                  {/* Line to the next step */}
                  {!last && (
                    <span
                      aria-hidden
                      className="absolute left-[9px] top-5 bottom-0 w-px lg:left-5 lg:right-[-1.5rem] lg:top-[9px] lg:bottom-auto lg:h-px lg:w-auto bg-[#8b282b]/40"
                    />
                  )}
                  <span
                    aria-hidden
                    className={`absolute left-0 top-0.5 lg:top-0 h-5 w-5 rounded-full border-2 ${
                      last ? "border-[#8b282b] bg-[#F7DF8C] ring-4 ring-[#F7DF8C]/40" : "border-[#8b282b] bg-[#f9f1e6]"
                    }`}
                  />
                  <p className="text-sm text-[#5e3536]/80">{step.when}</p>
                  <h3 className={`${bodoni_moda.className} mt-1 text-2xl leading-tight ${last ? "text-[#8b282b] font-bold" : "text-[#222222]"}`}>
                    {step.title}
                  </h3>
                  <p className="mt-2 text-base leading-relaxed text-[#2b2224] text-pretty">{step.body}</p>
                </li>
              );
            })}
          </ol>
        </div>
      </section>

      {/* The exams */}
      <section aria-labelledby="exams-title" className="bg-[#222222] text-[#f9f1e6]">
        <div className="px-6 sm:px-10 lg:px-15 py-20 sm:py-28 max-w-6xl mx-auto">
          <h2
            id="exams-title"
            className={`${bodoni_moda.className} text-4xl sm:text-5xl leading-tight text-[#F7DF8C] max-w-3xl text-balance`}
          >
            The three exams, in brief
          </h2>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#f9f1e6]/80 font-light text-pretty">
            Girls can now apply to all three, as well as boys. Dates, age limits
            and seats change each year, so always check the official notice.
          </p>

          <div className="mt-14 grid grid-cols-1 md:grid-cols-3 border-t border-[#F7DF8C]/25">
            {exams.map((exam) => (
              <article
                key={exam.name}
                className="py-8 md:py-10 md:px-8 md:first:pl-0 md:last:pr-0 border-b md:border-b-0 md:border-l md:first:border-l-0 last:border-b-0 border-[#F7DF8C]/25"
              >
                <h3 className={`${bodoni_moda.className} text-2xl sm:text-3xl text-[#f9f1e6]`}>{exam.name}</h3>
                <dl className="mt-5 space-y-4 text-base leading-relaxed">
                  <div>
                    <dt className="text-sm text-[#F7DF8C]/80">Leads to</dt>
                    <dd className="text-[#f9f1e6]">{exam.joins}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-[#F7DF8C]/80">When it is taken</dt>
                    <dd className="text-[#f9f1e6]">{exam.sat}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-[#F7DF8C]/80">What it tests</dt>
                    <dd className="text-[#f9f1e6]/80 text-pretty">{exam.papers}</dd>
                  </div>
                  <div>
                    <dt className="text-sm text-[#F7DF8C]/80">Conducted by</dt>
                    <dd className="text-[#f9f1e6]/80 text-pretty">{exam.by}</dd>
                  </div>
                </dl>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* How we prepare */}
      <section aria-labelledby="prep-title" className="bg-[#f9f1e6] text-[#222222]">
        <div className="px-6 sm:px-10 lg:px-15 py-20 sm:py-28 max-w-6xl mx-auto">
          <h2
            id="prep-title"
            className={`${bodoni_moda.className} text-4xl sm:text-5xl leading-tight text-[#8b282b] max-w-3xl text-balance`}
          >
            How we prepare them
          </h2>
          <p className="mt-5 max-w-2xl text-base sm:text-lg leading-relaxed text-[#2b2224] text-pretty">
            These exams test more than a written paper. They look for a child
            who is disciplined, fit and sure of themselves, and that is what
            school life here is built to grow.
          </p>
          <dl className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-x-16 border-t border-[#5e3536]/15">
            {preparation.map((item) => (
              <div key={item.title} className="py-8 border-b border-[#5e3536]/15">
                <dt className={`${bodoni_moda.className} text-xl sm:text-2xl text-[#222222]`}>{item.title}</dt>
                <dd className="mt-3 text-base leading-[1.75] text-[#2b2224] text-pretty">{item.body}</dd>
              </div>
            ))}
          </dl>
          {/* TODO(school): add when preparation starts, how many classes a week, mock tests,
              and the names or numbers of students who have cleared these exams. Results are the
              strongest thing this page could show. */}
        </div>
      </section>

      {/* What each class studies */}
      <section id="curriculum" aria-labelledby="curriculum-title" className="scroll-mt-24 bg-[#222222] text-[#f9f1e6] overflow-hidden">
        <div className="px-6 sm:px-10 lg:px-15 py-20 sm:py-28 max-w-6xl mx-auto">
          <h2
            id="curriculum-title"
            className={`${bodoni_moda.className} text-4xl sm:text-5xl leading-tight text-[#F7DF8C] max-w-3xl text-balance`}
          >
            What each class studies
          </h2>
          <p className="mt-4 mb-6 max-w-2xl text-base sm:text-lg leading-relaxed text-[#f9f1e6]/80 font-light text-pretty">
            Every class follows the CBSE curriculum. Entrance years are marked
            in red. Swipe through, or pick your child’s class to jump to it.
          </p>
          <CurriculumPicker classes={curriculum} />
        </div>
      </section>

      {/* The path through school */}
      <section aria-labelledby="path-title" className="bg-[#f9f1e6] text-[#222222]">
        <div className="px-6 sm:px-10 lg:px-15 py-20 sm:py-28 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-36">
              <h2
                id="path-title"
                className={`${bodoni_moda.className} text-4xl sm:text-5xl leading-tight text-[#8b282b] text-balance`}
              >
                The years at school
              </h2>
              <p className="mt-5 text-base sm:text-lg leading-relaxed text-[#2b2224] text-pretty">
                What changes as children grow is how much they take on, and how
                much we ask of them.
              </p>
            </div>
          </div>

          <ol className="lg:col-span-8 relative">
            {stages.map((stage, i) => (
              <li key={stage.classes} className="relative pl-10 sm:pl-14 pb-12 last:pb-0">
                {i < stages.length - 1 && (
                  <span aria-hidden className="draw-line absolute left-[7px] sm:left-[9px] top-3 bottom-0 w-px bg-[#8b282b]/50" />
                )}
                <span
                  aria-hidden
                  className={`absolute left-0 top-1.5 h-[15px] w-[15px] sm:h-[19px] sm:w-[19px] rounded-full border-2 border-[#8b282b] ${
                    i === stages.length - 1 ? "bg-[#8b282b]" : "bg-[#f9f1e6]"
                  }`}
                />
                <p className="text-sm sm:text-base text-[#5e3536]/80">{stage.classes}</p>
                <h3 className={`${bodoni_moda.className} text-2xl sm:text-3xl text-[#222222] mt-1`}>{stage.name}</h3>
                <p className="mt-3 max-w-xl text-base leading-[1.75] text-[#2b2224] text-pretty">{stage.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Closing invitation */}
      <CamoTorchSection imageSrc={camoBanner} className="border-t border-[#F7DF8C]/20 border-b-7 border-b-[#8b282b]" torchSize={340}>
        <div className="px-6 sm:px-10 py-20 sm:py-28 max-w-3xl mx-auto text-center">
          <h2 className={`${bodoni_moda.className} text-3xl sm:text-5xl text-[#F7DF8C] leading-tight text-balance`}>
            Start your child on the road early
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#f9f1e6]/80 font-light text-pretty">
            Admissions are open from Nursery to Class 8. The sooner a child
            starts, the more time they have to prepare.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center items-center">
            <Link
              href="/admissions"
              className="press w-full max-w-xs sm:w-auto bg-linear-180 from-[#8b282b] to-[#812820] px-6 py-3 text-[#faf3ed] rounded-[8px] text-base sm:text-lg hover:shadow-[0_4px_14px_rgba(0,0,0,0.5)] transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7DF8C]"
            >
              See admissions
            </Link>
            <Link
              href="/admissions#prospectus"
              className="press w-full max-w-xs sm:w-auto bg-[#f9f1e6] px-6 py-3 text-[#8b282b] rounded-[8px] border-2 border-[#5e3536] text-base sm:text-lg hover:shadow-[0_4px_14px_rgba(0,0,0,0.5)] transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7DF8C]"
            >
              Request a prospectus
            </Link>
          </div>
        </div>
      </CamoTorchSection>
    </main>
  );
}
