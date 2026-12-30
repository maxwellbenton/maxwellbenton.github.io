import { work } from "../content";

export default function Work() {
  return (
    <section id="work" className="wrap scroll-mt-8 border-t border-gray-200 py-20 sm:py-24">
      <h2 className="section-title">Selected work</h2>
      <p className="mt-4 max-w-prose text-lg text-quiet">
        These are my own sketches. A <span className="font-semibold text-added">green plus</span>{" "}
        marks what we added.
      </p>
      <div className="mt-14 space-y-20 sm:space-y-24">
        {work.map(({ title, body, image, width, height, alt }) => (
          <article key={title} className="grid items-center gap-6 md:grid-cols-[5fr_7fr] md:gap-14">
            <div>
              <h3 className="text-2xl font-semibold tracking-tight">{title}</h3>
              <p className="mt-3 max-w-prose text-lg leading-relaxed text-quiet">{body}</p>
            </div>
            <img
              src={image}
              width={width}
              height={height}
              alt={alt}
              loading="lazy"
              className="mx-auto h-auto max-h-[460px] w-full object-contain"
            />
          </article>
        ))}
      </div>
    </section>
  );
}
