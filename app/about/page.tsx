import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { bodoni_moda, tiro_devanagari } from "../ui/fonts";
import campusImage from "@/public/campus.png";
import directorImage from "@/public/director.jpg";
import principalImage from "@/public/principal.jpg";
import CamoTorchSection from "../components/CamoTorchSection";
import camoBg from "@/public/camo-bg.png";
import camoBanner from "@/public/camo-banner.png";

// The page is built on the school motto from the crest: Shiksha, Sanskar, Samarpan.
// Each word opens one chapter, so the motto in the opening doubles as the page's contents.
const motto = [
  { id: "shiksha", hindi: "शिक्षा", latin: "Shiksha", english: "Education" },
  { id: "sanskar", hindi: "संस्कार", latin: "Sanskar", english: "Values" },
  { id: "samarpan", hindi: "समर्पण", latin: "Samarpan", english: "Dedication" },
] as const;

const offerings = [
  {
    title: "The CBSE curriculum",
    body: "The full CBSE syllabus is the core of every school day, taught with the same care for routine and order that runs through the rest of school life.",
  },
  {
    title: "RIMC and Sainik School entrance",
    body: "Students who hope to join the Rashtriya Indian Military College or a Sainik School get guided preparation for the entrance exams alongside their regular studies.",
  },
  {
    title: "Sport for every child",
    body: "Time on the field is part of the timetable, not an afterthought. Every child gets real exposure to sport, and with it fitness, teamwork and the habit of trying again.",
  },
];

type Theme = "dark" | "light";

function ChapterTitle({ index, theme, id }: { index: number; theme: Theme; id: string }) {
  const word = motto[index];
  const dark = theme === "dark";
  return (
    <h2 id={id} className="mb-12 sm:mb-16 flex flex-wrap items-baseline gap-x-5 gap-y-1">
      <span
        lang="hi"
        className={`${tiro_devanagari.className} text-6xl sm:text-7xl lg:text-8xl leading-none ${
          dark ? "text-[#F7DF8C]" : "text-[#8b282b]"
        }`}
      >
        {word.hindi}
      </span>
      <span
        className={`${bodoni_moda.className} text-xl sm:text-2xl italic ${
          dark ? "text-[#f9f1e6]/75" : "text-[#5e3536]"
        }`}
      >
        {word.latin}, {word.english.toLowerCase()}
      </span>
    </h2>
  );
}

function Portrait({
  alt,
  caption,
  theme,
  src,
}: {
  alt: string;
  caption: string;
  theme: Theme;
  src?: StaticImageData;
}) {
  const dark = theme === "dark";
  return (
    <figure className="w-full max-w-sm mx-auto lg:mx-0">
      <div
        className={`relative aspect-[4/5] w-full overflow-hidden rounded-[2rem] ${
          dark ? "bg-[#1a1a1a]" : "bg-[#eadfce]"
        } shadow-[0_24px_48px_-16px_rgba(20,6,8,0.45)]`}
      >
        {/* Without a portrait, the campus photo stands in */}
        <Image
          src={src ?? campusImage}
          alt={alt}
          fill
          placeholder={src ? "blur" : "empty"}
          className={`object-cover ${src ? "object-top" : "object-center"}`}
          sizes="(max-width: 1024px) 90vw, 30vw"
        />
      </div>
      <figcaption className={`mt-4 text-sm ${dark ? "text-[#f9f1e6]/60" : "text-[#5e3536]/80"}`}>
        {caption}
      </figcaption>
    </figure>
  );
}

function Message({
  quote,
  children,
  name,
  role,
  theme,
}: {
  quote: string;
  children: ReactNode;
  name: string;
  role: string;
  theme: Theme;
}) {
  const dark = theme === "dark";
  return (
    <div className="max-w-xl">
      <blockquote
        className={`${bodoni_moda.className} text-2xl sm:text-3xl lg:text-[2.1rem] leading-snug mb-10 text-balance ${
          dark ? "text-[#F7DF8C]" : "text-[#8b282b]"
        }`}
      >
        <p>&ldquo;{quote}&rdquo;</p>
      </blockquote>
      <div
        className={`space-y-5 text-base sm:text-[1.0625rem] leading-[1.8] text-pretty ${
          dark ? "text-[#f9f1e6]/85" : "text-[#2b2224]"
        }`}
      >
        {children}
      </div>
      <div className="mt-10">
        <p className={`${bodoni_moda.className} text-xl ${dark ? "text-[#f9f1e6]" : "text-[#222222]"}`}>
          {name}
        </p>
        <p className={`text-sm mt-1 ${dark ? "text-[#f9f1e6]/60" : "text-[#5e3536]/80"}`}>{role}</p>
      </div>
    </div>
  );
}

export default function Page() {
  return (
    <main className="bg-[#222222]">
      {/* Opening: the idea behind the school, with the motto as the page's contents */}
      <CamoTorchSection imageSrc={camoBg} torchSize={340}>
        <div className="px-6 sm:px-10 lg:px-15 pt-36 sm:pt-44 lg:pt-48 pb-16 sm:pb-24 max-w-6xl mx-auto">
          <h1
            style={{ '--i': 0 } as React.CSSProperties}
            className={`reveal ${bodoni_moda.className} text-[2.5rem] sm:text-6xl lg:text-7xl leading-[1.05] text-[#f9f1e6] max-w-4xl text-balance`}
          >
            Army values, taught from the very first classroom.
          </h1>
          <p style={{ '--i': 1 } as React.CSSProperties} className="reveal mt-8 max-w-2xl text-lg sm:text-xl leading-relaxed text-[#f9f1e6]/80 font-light text-pretty">
            RPS Bal Sainik Vidyalaya was founded to become India&apos;s first
            private Sainik school. Our director served in the Indian Army; our
            principal has taught in army schools across the country. Together they
            run a CBSE school where routine, respect and a sense of duty are part
            of every day.
          </p>

          <nav aria-label="Our motto" style={{ '--i': 2 } as React.CSSProperties} className="reveal mt-16 sm:mt-20 border-t border-[#F7DF8C]/25">
            <ul className="grid grid-cols-1 sm:grid-cols-3">
              {motto.map((word) => (
                <li
                  key={word.id}
                  className="border-b sm:border-b-0 sm:border-r last:border-r-0 last:border-b-0 border-[#F7DF8C]/25"
                >
                  <a
                    href={`#${word.id}`}
                    className="group flex sm:flex-col items-baseline sm:items-start gap-4 sm:gap-3 py-6 sm:py-8 sm:px-6 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7DF8C] rounded-sm"
                  >
                    <span
                      lang="hi"
                      className={`${tiro_devanagari.className} text-4xl sm:text-5xl lg:text-6xl leading-none text-[#F7DF8C] transition-transform duration-300 group-hover:-translate-y-1`}
                    >
                      {word.hindi}
                    </span>
                    <span className="text-[#f9f1e6]/70 text-sm sm:text-base transition-colors group-hover:text-[#f9f1e6]">
                      {word.latin}, {word.english.toLowerCase()}
                    </span>
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </CamoTorchSection>

      {/* Shiksha: what children learn here */}
      <section id="shiksha" aria-labelledby="shiksha-title" className="scroll-mt-24 bg-[#f9f1e6] text-[#222222]">
        <div className="px-6 sm:px-10 lg:px-15 py-20 sm:py-28 max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-16">
          <div className="lg:col-span-5">
            <ChapterTitle index={0} theme="light" id="shiksha-title" />
            <p className={`${bodoni_moda.className} text-2xl sm:text-3xl leading-snug text-[#222222] -mt-4 text-balance`}>
              A complete CBSE education, with the extra preparation a future cadet
              needs.
            </p>
          </div>
          <dl className="lg:col-span-7 lg:pt-4 divide-y divide-[#5e3536]/15 border-y border-[#5e3536]/15">
            {offerings.map((item) => (
              <div key={item.title} className="py-7 sm:py-8 grid sm:grid-cols-[minmax(0,13rem)_1fr] gap-2 sm:gap-8">
                <dt className={`${bodoni_moda.className} text-xl text-[#8b282b]`}>{item.title}</dt>
                <dd className="text-base leading-[1.75] text-[#2b2224]">{item.body}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* Sanskar: the Director and the army way of life */}
      <section id="sanskar" aria-labelledby="sanskar-title" className="scroll-mt-24 bg-[#222222]">
        <div className="px-6 sm:px-10 lg:px-15 py-20 sm:py-28 max-w-6xl mx-auto">
          <ChapterTitle index={1} theme="dark" id="sanskar-title" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5">
              <Portrait
                theme="dark"
                src={directorImage}
                alt="Col Bipin Kumar Shukla (Retd), Director of RPS Bal Sainik Vidyalaya"
                caption="Col Bipin Kumar Shukla (Retd) served in the Army Education Corps."
              />
            </div>
            <div className="lg:col-span-7">
              <Message
                theme="dark"
                quote="Discipline and values are not lessons you read once. They are a way of living."
                name="Col Bipin Kumar Shukla (Retd)"
                role="Director"
              >
                <p>
                  I spent my years in uniform with the Army Education Corps, and
                  the army taught me what no textbook could: the habits you
                  practise every morning become the person you are.
                </p>
                <p>
                  I started RPS Bal Sainik Vidyalaya so that children could grow up
                  inside that way of life, not only hear about it. We set out to
                  build India&apos;s first private Sainik school, where the CBSE
                  classroom, preparation for RIMC and the Sainik School entrance,
                  and the sports field all share the same spirit.
                </p>
                <p>
                  Here, children learn to be on time, to keep their things in order
                  and to look out for the person beside them. Whatever path they
                  choose after school, I want them to carry that discipline and
                  pride with them.
                </p>
              </Message>
            </div>
          </div>
        </div>
      </section>

      {/* Samarpan: the Principal and her care for each child */}
      <section id="samarpan" aria-labelledby="samarpan-title" className="scroll-mt-24 bg-[#f9f1e6] text-[#222222]">
        <div className="px-6 sm:px-10 lg:px-15 py-20 sm:py-28 max-w-6xl mx-auto">
          <ChapterTitle index={2} theme="light" id="samarpan-title" />
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:order-2">
              <Portrait
                theme="light"
                src={principalImage}
                alt="Aruna Shukla, Principal of RPS Bal Sainik Vidyalaya"
                caption="Aruna Shukla has taught in army schools across India for over 20 years."
              />
            </div>
            <div className="lg:col-span-7 lg:order-1">
              <Message
                theme="light"
                quote="A child who looks forward to school is a child who keeps learning."
                name="Aruna Shukla"
                role="Principal"
              >
                <p>
                  For more than twenty years I have taught in army schools across
                  India, much of that time with our youngest learners in
                  pre-school. Children from so many states have passed through my
                  classrooms, and each of them taught me the same thing: no two
                  children are alike, and every child learns best when they feel
                  they belong.
                </p>
                <p>
                  So I want our school to be a place children are happy to come to
                  every morning, not only a place to study. Discipline matters
                  here, and so does joy.
                </p>
                <p>
                  I also spend my time with the young teachers who join us, passing
                  on what the classroom has taught me, so that every child who
                  walks through our gate is welcomed and understood.
                </p>
              </Message>
            </div>
          </div>
        </div>
      </section>

      {/* Closing invitation */}
      <CamoTorchSection imageSrc={camoBanner} className="border-b-7 border-[#8b282b]" torchSize={340}>
        <div className="px-6 sm:px-10 py-20 sm:py-28 max-w-3xl mx-auto text-center">
          <h2 className={`${bodoni_moda.className} text-3xl sm:text-5xl text-[#F7DF8C] leading-tight text-balance`}>
            Come and see a school day for yourself
          </h2>
          <p className="mt-5 text-base sm:text-lg text-[#f9f1e6]/80 font-light">
            Meet our teachers, walk the campus and ask us anything about admissions.
          </p>
          <div className="mt-9 flex flex-col sm:flex-row gap-3 sm:gap-5 justify-center items-center">
            <Link
              href="/admissions"
              className="press w-full max-w-xs sm:w-auto bg-linear-180 from-[#8b282b] to-[#812820] px-6 py-3 text-[#faf3ed] rounded-[8px] text-base sm:text-lg hover:shadow-[0_4px_14px_rgba(0,0,0,0.5)] transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7DF8C]"
            >
              See admissions
            </Link>
            <Link
              href="/contact"
              className="press w-full max-w-xs sm:w-auto bg-[#f9f1e6] px-6 py-3 text-[#8b282b] rounded-[8px] border-2 border-[#5e3536] text-base sm:text-lg hover:shadow-[0_4px_14px_rgba(0,0,0,0.5)] transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F7DF8C]"
            >
              Contact us
            </Link>
          </div>
        </div>
      </CamoTorchSection>
    </main>
  );
}
