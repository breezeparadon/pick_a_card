import { Phrase } from "@/components/shared/phrase";
import { landing } from "@/content/site";
import { ValueCard, ValuesHairline } from "./values/values-motion";

const { values } = landing;

const icons = [
  <path key="moon" d="M19.5 14.4A8.5 8.5 0 0 1 9.6 4.5a8.5 8.5 0 1 0 9.9 9.9Z" />,
  <g key="ribbon-heart">
    <path d="M12 13.5 5.8 8.6a2.6 2.6 0 0 1 3.6-3.7L12 7.5l2.6-2.6a2.6 2.6 0 0 1 3.6 3.7L12 13.5Z" />
    <path d="m12 13.5-5.5 6v-3l-3-.5 4.7-5.4m3.8 2.9 5.5 6v-3l3-.5-4.7-5.4" />
  </g>,
  <g key="key-sparkle">
    <circle cx="8" cy="8" r="3.5" />
    <path d="m10.5 10.5 8 8m-2-2 2-2m-4 0 2-2m2.5-9v5m-2.5-2.5h5" />
  </g>,
];

export function Values() {
  return (
    <section aria-labelledby="values-title" className="relative bg-night-900 px-6 py-14 md:py-20">
      <ValuesHairline />
      <div className="mx-auto max-w-6xl">
        <h2 id="values-title" className="text-center font-display text-[clamp(1.5rem,7vw,1.875rem)] leading-snug text-bone-50 md:text-5xl">
          <Phrase text={values.title} />
        </h2>
        <ul role="list" className="mt-6 grid grid-cols-2 gap-3 md:mt-12 md:grid-cols-3 md:gap-10">
          {values.items.map((item, index) => (
            <ValueCard
              key={item.title}
              index={index}
              icon={
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="size-8">
                  {icons[index]}
                </svg>
              }
            >
              <h3 className="font-display text-[clamp(0.875rem,4vw,1.125rem)] leading-snug md:text-xl text-bone-50"><Phrase text={item.title} /></h3>
              <p className="mt-1 text-sm leading-relaxed md:mt-2 md:text-base text-bone-300">{item.body}</p>
            </ValueCard>
          ))}
        </ul>
      </div>
    </section>
  );
}
