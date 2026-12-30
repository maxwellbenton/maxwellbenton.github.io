import photo from "../assets/profile.webp";
import resume from "../assets/maxwell-benton-resume.pdf";
import { me } from "../content";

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
      <div className="sketch mx-auto w-full max-w-md p-3">
        <img
          src={photo}
          width={640}
          height={640}
          alt="Max outdoors in a meadow with his son on his shoulders"
          className="aspect-square w-full rounded-[18px] object-cover"
        />
      </div>
    </section>
  );
}
