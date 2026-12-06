import Image from 'next/image';
import hero from '@/public/home-hero.png'

// The child stands on the right of home-hero.png (face at ~76% across), so the
// photo is anchored towards its right edge at every width to keep him in frame.

export default function Hero(){
    return (
      <>
        {/* Phones and tablets: the same faded photo, placed under the text so it never sits behind it */}
        <div
          className='reveal-fade pointer-events-none relative z-0 -mt-4 h-[340px] sm:h-[400px] md:h-[440px] w-full overflow-hidden lg:hidden'
          style={{
            maskImage: `
            radial-gradient(ellipse 80% 75% at 60% 55%, black 45%, transparent 80%),
            linear-gradient(to bottom, transparent 0%, black 25%, black 82%, transparent 100%)
          `,
            WebkitMaskImage: `
            radial-gradient(ellipse 80% 75% at 60% 55%, black 45%, transparent 80%),
            linear-gradient(to bottom, transparent 0%, black 25%, black 82%, transparent 100%)
          `,
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
        >
          {/* The photo keeps its full size and the frame above crops it from the bottom (cap to chest in view, legs cropped) */}
          <div className='absolute inset-x-0 top-0 h-[420px] sm:h-[520px] md:h-[560px]'>
            <Image
              src={hero}
              alt='A student in uniform saluting at the school gate'
              fill
              sizes='100vw'
              className='object-cover object-right-top'
              priority
            />
          </div>
        </div>

        {/* Laptop and up: the original full-width faded photo behind the hero */}
        <div
          className='reveal-fade pointer-events-none absolute inset-0 z-0 hidden overflow-hidden lg:block'
          style={{
            maskImage: `
            linear-gradient(135deg, transparent 0%, transparent 35%, black 70%, black 100%)
          `,
            WebkitMaskImage: `
            radial-gradient(ellipse 50% 90% at 75% 55%, black 45%, transparent 75%),
            linear-gradient(to bottom, transparent 0%, transparent 10%, black 40%, black 100%)
          `,
            maskComposite: 'intersect',
            WebkitMaskComposite: 'source-in',
          }}
        >
          <Image
            src={hero}
            alt='Hero Image'
            className='h-full w-full object-cover object-[80%_center] pt-20 md:pt-10 pl-[0%] lg:pl-95'
            priority
          />
        </div>
      </>
    )
}
