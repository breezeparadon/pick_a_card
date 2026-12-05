import Image from "next/image";
import { photos } from "@/content/photos";
import { landing } from "@/content/site";
import { AboutScene, CollagePhoto, RevealCopy } from "./about/about-scene";

const { about } = landing;

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="scroll-mt-24 overflow-x-clip px-6 py-16 md:py-24">
      <AboutScene wordmark={about.wordmark}>
        <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div className="max-w-xl">
            <p className="mb-3 font-semibold text-candy-200">{about.eyebrow}</p>
            <h2 id="about-title" className="font-display text-3xl leading-snug text-bone-50 md:text-5xl">
              {about.title}
            </h2>
            <RevealCopy paragraphs={about.body} />
          </div>

          <div className="grid aspect-[5/4] w-full max-w-xl grid-cols-[2fr_1fr] grid-rows-2 gap-3 justify-self-center">
            {about.photos.map((key, index) => {
              const photo = photos[key];
              const tall = index === 0;
              return (
                <CollagePhoto
                  key={key}
                  className={tall ? "row-span-2 my-4" : index === 1 ? "mb-2" : "mt-2"}
                >
                  <Image
                    src={photo.src}
                    alt={photo.alt}
                    fill
                    sizes={tall
                      ? "(min-width: 1200px) 355px, (min-width: 1024px) calc((100vw - 136px) / 3), (min-width: 624px) 376px, calc((100vw - 60px) * 2 / 3)"
                      : "(min-width: 1200px) 177px, (min-width: 1024px) calc((100vw - 136px) / 6), (min-width: 624px) 188px, calc((100vw - 60px) / 3)"}
                    className="object-cover"
                  />
                </CollagePhoto>
              );
            })}
          </div>
        </div>
      </AboutScene>
    </section>
  );
}
