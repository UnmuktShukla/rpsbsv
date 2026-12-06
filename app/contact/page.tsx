import type { Metadata } from "next";
import { MapPin, MessageCircle, Phone } from "lucide-react";
import { bodoni_moda } from "../ui/fonts";
import CamoTorchSection from "../components/CamoTorchSection";
import EnquiryButton from "../components/EnquiryButton";
import { schoolWhatsApp } from "@/lib/lead";
import { channelUrl } from "@/lib/youtube";
import camoBg from "@/public/camo-bg.png";

// A parent who opens this page wants to call, message or find the way, so those three come
// first, with the numbers themselves large enough to read and tap. The address and office
// number are from the school's Google Maps listing; the hours are from the school.

export const metadata: Metadata = {
  title: "Contact Us | RPS Bal Sainik Vidyalaya",
  description:
    "Call, WhatsApp or visit RPS Bal Sainik Vidyalaya on Narayanpur Road, Behta, Uttar Pradesh 226008. Office hours 8 am to 2 pm.",
};

const office = { display: "+91 94542 11779", tel: "+919454211779" };
const whatsApp = schoolWhatsApp && {
  display: `+${schoolWhatsApp.slice(0, 2)} ${schoolWhatsApp.slice(2, 7)} ${schoolWhatsApp.slice(7)}`,
  href: `https://wa.me/${schoolWhatsApp}?text=${encodeURIComponent("Hello RPS Bal Sainik Vidyalaya. ")}`,
};
const address = ["Narayanpur Road, Behta", "Uttar Pradesh 226008"];
const place = { lat: 26.7962132, lng: 80.8040494 };
const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${place.lat},${place.lng}`;
const mapEmbedUrl = `https://www.google.com/maps?q=${place.lat},${place.lng}&z=15&output=embed`;

const ways = [
  {
    label: "Call the office",
    value: office.display,
    href: `tel:${office.tel}`,
    Icon: Phone,
  },
  ...(whatsApp
    ? [{ label: "Message on WhatsApp", value: whatsApp.display, href: whatsApp.href, Icon: MessageCircle, external: true }]
    : []),
  {
    label: "Get directions",
    value: "Open in Google Maps",
    href: directionsUrl,
    Icon: MapPin,
    external: true,
  },
];

export default function Page() {
  return (
    <main className="min-h-screen bg-[#222222]">
      <CamoTorchSection imageSrc={camoBg} className="border-b border-[#F7DF8C]/20" torchSize={320}>
        <section
          aria-labelledby="contact-title"
          className="px-5 sm:px-8 lg:px-15 pt-36 sm:pt-44 pb-14 sm:pb-20 max-w-6xl mx-auto"
        >
          <h1
            id="contact-title"
            className={`${bodoni_moda.className} text-4xl sm:text-6xl text-[#F7DF8C] font-bold leading-[1.1]`}
          >
            Contact the school
          </h1>
          <p className="mt-5 max-w-xl text-base sm:text-lg text-[#f9f1e6]/85 font-light leading-relaxed text-pretty">
            The office is open from 8 am to 2 pm. Call or message with any
            question about admission, and call before you visit so someone is
            there to show you around.
          </p>

          {/* The three ways in, as one row of large targets divided by rules, not cards */}
          <ul className="mt-12 grid grid-cols-1 md:grid-cols-3 border-t border-[#F7DF8C]/30">
            {ways.map(({ label, value, href, Icon, external }) => (
              <li key={label} className="border-b md:border-b-0 md:border-r last:border-r-0 border-[#F7DF8C]/30">
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="group flex h-full flex-col gap-3 py-6 md:px-6 md:first:pl-0 hover:bg-[#F7DF8C]/[0.04] transition-colors duration-300 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#F7DF8C]"
                >
                  <span className="flex items-center gap-2.5 text-sm sm:text-base text-[#f9f1e6]/75">
                    <Icon className="h-4 w-4 text-[#F7DF8C]" aria-hidden />
                    {label}
                  </span>
                  <span
                    className={`${bodoni_moda.className} text-2xl sm:text-3xl text-[#f9f1e6] group-hover:text-[#F7DF8C] transition-colors duration-300 tabular-nums`}
                  >
                    {value}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </CamoTorchSection>

      <section aria-labelledby="visit-title" className="bg-[#f9f1e6] text-[#222222] px-5 sm:px-8 lg:px-15 py-16 sm:py-24">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <div className="lg:col-span-4">
            <h2 id="visit-title" className={`${bodoni_moda.className} text-3xl sm:text-4xl text-[#8b282b] font-bold`}>
              Visit us
            </h2>
            <address className={`${bodoni_moda.className} mt-6 not-italic text-xl sm:text-2xl leading-snug text-[#222222]`}>
              RPS Bal Sainik Vidyalaya
              {address.map((line) => (
                <span key={line} className="block">
                  {line}
                </span>
              ))}
            </address>
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="grow-underline mt-4 inline-block font-semibold text-[#8b282b]"
            >
              Get directions
            </a>
            <dl className="mt-8">
              <dt className="text-sm text-[#5e3536]/80">Office hours</dt>
              <dd className={`${bodoni_moda.className} mt-1 text-xl sm:text-2xl text-[#222222]`}>8 am to 2 pm</dd>
            </dl>

            <div className="mt-12 border-t-2 border-[#8b282b] pt-6">
              <h2 className={`${bodoni_moda.className} text-2xl text-[#222222] font-semibold`}>Want the school to call you?</h2>
              <p className="mt-2 text-base leading-relaxed text-[#2b2224] text-pretty">
                Leave your number and the office will call you back.
              </p>
              <EnquiryButton className="press mt-5 inline-flex items-center gap-3 rounded-[8px] bg-linear-180 from-[#8b282b] to-[#812820] px-6 py-3 text-[#faf3ed] font-black hover:shadow-[0_4px_14px_rgba(0,0,0,0.35)] transition-shadow duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#8b282b]">
                Request a callback
                <Phone className="h-5 w-5" aria-hidden />
              </EnquiryButton>
            </div>

            <p className="mt-12 text-base text-[#2b2224]">
              See school life on{" "}
              <a href="https://www.instagram.com/rpsbalvidyalaya/" target="_blank" rel="noopener noreferrer" className="grow-underline font-semibold text-[#8b282b]">
                Instagram
              </a>{" "}
              and{" "}
              <a href={channelUrl} target="_blank" rel="noopener noreferrer" className="grow-underline font-semibold text-[#8b282b]">
                YouTube
              </a>
              .
            </p>
          </div>

          <div className="lg:col-span-8">
            <div className="relative aspect-[4/3] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl border-2 border-[#5e3536]/40 bg-[#e9dfd1]">
              <iframe
                src={mapEmbedUrl}
                title="Map showing RPS Bal Sainik Vidyalaya on Narayanpur Road, Behta"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="absolute inset-0 h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
