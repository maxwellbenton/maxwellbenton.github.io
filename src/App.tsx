import Experience from "./components/Experience";
import Gnomes from "./components/Gnomes";
import Hero from "./components/Hero";
import Work from "./components/Work";
import { me } from "./content";

export default function App() {
  return (
    <>
      <header className="wrap py-5">
        <nav aria-label="Main" className="-mx-2 flex flex-wrap sm:justify-end">
          {[
            ["Work", "#work"],
            ["Experience", "#experience"],
            ["LinkedIn", me.linkedin],
            ["GitHub", me.github],
          ].map(([label, href]) => (
            <a key={label} href={href} className="px-2 py-3 font-medium hover:text-line sm:px-3">
              {label}
            </a>
          ))}
        </nav>
      </header>
      <main>
        <Hero />
        <Work />
        <Experience />
      </main>
      <footer className="wrap border-t border-gray-200 py-20">
        <h2 className="section-title">Hiring? Let's talk.</h2>
        <a href={`mailto:${me.email}`} className="link mt-5 inline-block break-all text-xl sm:text-2xl">
          {me.email}
        </a>
        <div className="mt-14">
          <Gnomes />
        </div>
      </footer>
    </>
  );
}
