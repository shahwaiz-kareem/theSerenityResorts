import { brandStory } from "@/app/content";

export default function StorySection() {
  const story = brandStory;
  return (
    <section className="relative w-full overflow-hidden bg-primary px-6 py-28 text-center text-primary-foreground md:py-36">
      {/* Background Glow */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary-foreground/10 blur-[120px]" />

      <div className="relative mx-auto flex max-w-2xl flex-col items-center space-y-6 md:space-y-8">
        <span className="text-xs font-semibold uppercase tracking-[0.35em] text-primary-foreground/70 md:text-sm">
          {story.tagline}
        </span>

        <h2 className="font-serif text-4xl font-light italic tracking-wide md:text-5xl lg:text-6xl">
          {story.heading}
        </h2>

        <div className="my-2 flex w-24 items-center justify-center space-x-3">
          <span className="h-px w-full bg-primary-foreground/20" />
          <span className="select-none text-xs text-primary-foreground/50">
            ✦
          </span>
          <span className="h-px w-full bg-primary-foreground/20" />
        </div>

        <blockquote className="relative w-full pt-4">
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 select-none font-serif text-7xl text-primary-foreground/10">
            “
          </span>

          <div className="space-y-6 text-base font-light leading-relaxed tracking-wide text-primary-foreground/90 md:text-lg lg:text-xl">
            {story.paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className={
                  index === story.paragraphs.length - 1
                    ? "pt-2 font-serif text-lg italic text-primary-foreground md:text-xl lg:text-2xl"
                    : ""
                }
              >
                {paragraph}
              </p>
            ))}
          </div>

          <span className="pointer-events-none absolute -bottom-14 left-1/2 -translate-x-1/2 select-none font-serif text-7xl text-primary-foreground/10">
            ”
          </span>
        </blockquote>
      </div>
    </section>
  );
}
