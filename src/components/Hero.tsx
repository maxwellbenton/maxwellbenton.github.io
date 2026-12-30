import photo from "../assets/profile.webp";
import resume from "../assets/maxwell-benton-resume.pdf";
import { me } from "../content";

/** The hero picture borrows the language of the project sketches: green is what gets added. */
function TeamSketch() {
  return (
    <figure className="mx-auto w-full max-w-md">
      <figcaption className="mb-2 pl-6 text-lg text-line">Your team</figcaption>
      <div className="sketch grid grid-cols-[2fr_5fr] gap-4 p-5 sm:gap-5 sm:p-6">
        <div className="grid gap-4 text-center text-sm text-quiet sm:text-base">
          {["Product", "Design", "Engineers"].map((name) => (
            <div
              key={name}
              className="grid place-items-center rounded-2xl border-2 border-gray-300"
            >
              {name}
            </div>
          ))}
        </div>
        <div className="sketch p-3 text-added">
          <span
            aria-hidden="true"
            className="absolute -top-[17px] left-1/2 z-10 -translate-x-1/2 bg-white px-2 text-3xl leading-none"
          >
            +
          </span>
          <img
            src={photo}
            width={640}
            height={640}
            alt="Max outdoors in a meadow with his son on his shoulders"
            className="aspect-[4/5] w-full rounded-[16px] object-cover"
          />
        </div>
      </div>
    </figure>
  );
}

export default function Hero() {
  return (
    <section className="wrap grid items-center gap-12 pb-20 pt-8 sm:pb-28 md:grid-cols-2 md:pt-14 lg:gap-20">
      <div>
        <h1 className="text-5xl font-bold tracking-tight lg:text-7xl">{me.name}</h1>
        <p className="mt-4 text-xl font-medium sm:text-2xl">{me.title}</p>
        <p className="mt-6 max-w-prose text-lg leading-relaxed text-quiet">{me.intro}</p>
        <div className="mt-8 flex flex-wrap items-center gap-x-7 gap-y-4">
          <a
            href={resume}
            download="Maxwell-Benton-Resume.pdf"
            className="rounded-xl bg-ink px-5 py-3 font-medium text-white hover:bg-line"
          >
            Download resume
          </a>
          <a href={`mailto:${me.email}`} className="link py-3 font-medium">
            Email me
          </a>
        </div>
        <p className="mt-6 text-quiet">{me.location}</p>
      </div>
      <TeamSketch />
    </section>
  );
}
