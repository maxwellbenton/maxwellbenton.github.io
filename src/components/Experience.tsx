import { jobs, sideProjects, skills } from "../content";

export default function Experience() {
  return (
    <>
      <section id="experience" className="wrap scroll-mt-8 border-t border-gray-200 py-20 sm:py-24">
        <h2 className="section-title">Experience</h2>
        <ol className="mt-12 space-y-10">
          {jobs.map(({ role, place, dates, body }) => (
            <li key={role} className="grid gap-2 md:grid-cols-[5fr_7fr] md:gap-14">
              <div>
                <h3 className="text-xl font-semibold">{role}</h3>
                <p className="text-quiet">{place}</p>
                <p className="text-quiet">{dates}</p>
              </div>
              <p className="max-w-prose text-lg leading-relaxed">{body}</p>
            </li>
          ))}
        </ol>
        <dl className="mt-16 grid gap-x-14 gap-y-7 sm:grid-cols-2">
          {skills.map(([name, list]) => (
            <div key={name}>
              <dt className="font-semibold">{name}</dt>
              <dd className="mt-1 text-quiet">{list}</dd>
            </div>
          ))}
        </dl>
      </section>
      <section className="wrap border-t border-gray-200 py-20 sm:py-24">
        <h2 className="section-title">After hours</h2>
        <p className="mt-4 max-w-prose text-lg text-quiet">
          I studied English literature, came to code through a bootcamp, and still learn best by
          making things. When I'm not at a keyboard I'm planting fruit trees.
        </p>
        <div className="mt-10 grid gap-10 md:grid-cols-3">
          {sideProjects.map(({ title, body, url }) => (
            <div key={title}>
              <h3 className="text-xl font-semibold">
                {url ? (
                  <a href={url} className="link">
                    {title}
                  </a>
                ) : (
                  title
                )}
              </h3>
              <p className="mt-2 leading-relaxed text-quiet">{body}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
