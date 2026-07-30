import { HighlightCard } from "./HighlightCard";
import CarouselContainer from "./shared/CarouselContainer";

export default function HighlightsCarousel({
  tagline,
  heading,
  description,
  items,
}) {
  return (
    <section className="w-full py-24 overflow-hidden">
      {/* Editorial Headers Layer */}
      <div className="flex flex-col items-center text-center space-y-3 mb-2 max-w-7xl mx-auto px-6">
        <span className="text-xs md:text-sm tracking-[0.3em] font-semibold  uppercase">
          {tagline}
        </span>
        <h2 className="text-4xl md:text-5xl font-serif  tracking-tight">
          {heading}
        </h2>
        <p className=" text-base md:text-lg max-w-xl pt-2">{description}</p>
      </div>

      {/* Your Carousel Container integration */}
      <CarouselContainer
        items={items}
        itemSize="basis-full md:basis-1/2 lg:basis-1/3"
        controlsVariant="top"
        heading="" // Handled cleanly by our custom header block above
      >
        <HighlightCard />
      </CarouselContainer>
    </section>
  );
}
