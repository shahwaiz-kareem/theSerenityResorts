import { cta } from "@/app/content";

export default function CTA({ contactInfo }) {
  const ctaData = cta;
  const Icon = ctaData.philosophy.icon;

  return (
    <section className="relative w-full bg-primary/5 px-6 py-28 text-center md:py-36">
      <div className="absolute left-1/2 top-0 h-16 w-px -translate-x-1/2 bg-primary/10" />

      <div className="mx-auto flex max-w-3xl flex-col items-center space-y-12">
        {/* Philosophy */}
        <div className="flex flex-col items-center space-y-6">
          <div className="rounded-full bg-primary/5 p-3">
            <Icon className="h-6 w-6 text-primary" strokeWidth={1.2} />
          </div>

          <span className="text-xs font-semibold uppercase tracking-[0.3em] text-primary md:text-sm">
            {ctaData.philosophy.tagline}
          </span>

          <p className="max-w-xl text-lg font-light italic leading-relaxed text-primary/80 md:text-xl">
            "{ctaData.philosophy.description}"
          </p>
        </div>

        <div className="h-px w-12 bg-primary/20" />

        {/* CTA */}
        <div className="flex flex-col space-y-4">
          <span className="font-serif text-sm italic text-primary/60 md:text-base">
            {ctaData.booking.tagline}
          </span>

          <h2 className="font-serif text-4xl uppercase leading-none tracking-tight text-primary md:text-5xl lg:text-6xl">
            {ctaData.booking.heading}
          </h2>

          <p className="mx-auto max-w-md pt-2 text-sm text-primary/70 md:text-base">
            {ctaData.booking.description}
          </p>
        </div>

        {/* Button */}
        <div className="flex w-full flex-col items-center space-y-4">
          <a
            href={"https://wa.me/" + contactInfo?.whatsapp}
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center justify-center space-x-3 rounded-full bg-primary px-8 py-4 text-sm font-semibold uppercase tracking-wider text-primary-foreground transition-all duration-300 hover:bg-primary/90 active:scale-[0.98]"
          >
            <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.501-5.734-1.453L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.825 1.451 5.436 0 9.86-4.37 9.864-9.799.002-2.63-1.023-5.101-2.885-6.965C16.428 1.977 13.96 1.95 12.01 1.95c-5.438 0-9.863 4.373-9.867 9.803-.001 1.73.457 3.419 1.323 4.921l-.991 3.616 3.71-.973zm11.133-7.56c-.307-.154-1.817-.895-2.097-.998-.28-.103-.483-.154-.686.154-.203.308-.787.998-.964 1.203-.178.206-.355.231-.662.077-.307-.154-1.3-.479-2.476-1.524-.914-.814-1.53-1.82-1.71-2.129-.178-.308-.019-.475.135-.629.138-.139.307-.359.462-.538.154-.18.206-.308.308-.514.103-.205.051-.385-.026-.538-.077-.154-.686-1.65-.939-2.26-.247-.591-.498-.511-.686-.521-.178-.009-.382-.01-.585-.01-.203 0-.534.077-.814.385-.28.308-1.068 1.043-1.068 2.544 0 1.501 1.093 2.951 1.246 3.156.154.205 2.152 3.285 5.213 4.607.728.314 1.296.502 1.74.643.73.232 1.396.199 1.922.121.587-.087 1.817-.743 2.071-1.462.254-.718.254-1.334.178-1.462-.076-.129-.28-.205-.587-.359z" />
            </svg>
            <span>Chat With Us On Whatsapp</span>
          </a>

          <span className="text-xs tracking-wider text-primary/50">
            Or call us directly at {contactInfo?.phone}
          </span>
        </div>
      </div>
    </section>
  );
}
