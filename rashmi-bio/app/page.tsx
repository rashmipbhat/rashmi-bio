import { profile, jobs } from "@/data/profile";
import Spotlight from "@/components/Spotlight";
import SkillExplorer from "@/components/SkillExplorer";
import ThemeToggle from "@/components/ThemeToggle";

export default function Home() {
  return (
    <main>
      <Spotlight>
        <header className="topbar"><ThemeToggle /></header>
        <section className="hero">
          <div>
            <h1>{profile.name}</h1>
            <p className="lede">{profile.intro}</p>
            <div className="links">
              <a className="btn primary" href={profile.links.email}>Email me</a>
              <a className="btn" href={profile.links.github}>GitHub</a>
              <a className="btn" href={profile.links.linkedin}>LinkedIn</a>
            </div>
          </div>
          <pre className="code" aria-label="Summary as a TypeScript object">{`const rashmi: Engineer = {
  role: "${profile.role}",
  stack: ["React", "Next.js",
          "TypeScript", "Redux"],
  location: "Bay Area, CA",
  open: true, // to new roles
};`}</pre>
        </section>
      </Spotlight>

      <section className="about">
        <h2>About</h2>
        {profile.about.map((p) => <p key={p}>{p}</p>)}
      </section>

      <section>
        <h2>Skills</h2>
        <SkillExplorer />
      </section>

      <section>
        <h2>Experience</h2>
        {jobs.map((j) => (
          <details className="job" key={j.company} open>
            <summary>
              <strong>{j.title}</strong>
              <span>{j.company}, {j.place} · {j.period}</span>
            </summary>
            <ul>{j.details.map((d) => <li key={d}>{d}</li>)}</ul>
          </details>
        ))}
      </section>

      <footer>© {new Date().getFullYear()} {profile.name}</footer>
    </main>
  );
}
