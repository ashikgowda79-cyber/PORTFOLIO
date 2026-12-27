"use client";
import { useEffect, useState } from "react";
import {
  ArrowUpRight,
  ArrowDown,
  Download,
  Github,
  Linkedin,
  Menu,
  X,
  Plus,
  Layers,
  BrainCircuit,
  ChartNoAxesCombined,
  ArrowRight,
  Mouse,
} from "lucide-react";
import Art from "./Art";
import { interests, skills, jobs, projects } from "./data";
const nav = [
  "Home",
  "About",
  "Interests",
  "Skills",
  "Projects",
  "Experience",
  "Contact",
];
const github = "https://github.com/ashikgowda79-cyber",
  linkedin = "https://linkedin.com/in/ashik-s-p-989385318",
  email = "ashikgowda79@gmail.com";
function Resume({ end = false }) {
  return (
    <a
      className={end ? "btn dark" : "btn"}
      download
      href="/resume/Ashik_SP_Resume.pdf"
    >
      Download {end ? "My " : ""}Resume <Download size={18} />
    </a>
  );
}
export default function Page() {
  const [active, set] = useState("Home"),
    [open, toggle] = useState(false),
    [skill, select] = useState(0),
    [project, choose] = useState(0);
  useEffect(() => {
    function scroll() {
      set(
        nav
          .filter(
            (n) =>
              document.getElementById(n)!.getBoundingClientRect().top <
              innerHeight * 0.4,
          )
          .pop() || "Home",
      );
    }
    scroll();
    window.addEventListener("scroll", scroll);
    return () => window.removeEventListener("scroll", scroll);
  }, []);
  const [repo, title, status, intro, detail, stack] = projects[project];
  return (
    <>
      <header
        onKeyDown={(e) => {
          if (e.key === "Escape") toggle(false);
        }}
      >
        <div className="wrap bar">
          <a href="#Home" className="brand" onClick={() => toggle(false)}>
            <img src="/icon.svg" width="39" alt="" />
            Ashik S P
          </a>
          <nav className={open ? "show" : ""}>
            {nav.map((n) => (
              <a
                key={n}
                href={"#" + n}
                aria-current={active === n ? "location" : undefined}
                onClick={() => toggle(false)}
              >
                {n}
              </a>
            ))}
          </nav>
          <a className="talk" href="#Contact" onClick={() => toggle(false)}>
            Let’s Talk <ArrowUpRight size={18} />
          </a>
          <button
            aria-label="Toggle navigation"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section id="Home" className="wrap">
          <div className="hero">
            <div className="copy">
              <small>
                <i /> Available for work
              </small>
              <h1>
                Ashik S P<em>.</em>
              </h1>
              <h2>Software Developer</h2>
              <p>
                I build web applications and intelligent tools that help people
                communicate, work and make decisions.
              </p>
              <div className="actions">
                <a className="btn dark" href="#Projects">
                  Explore My Work <ArrowUpRight size={19} />
                </a>
                <Resume />
              </div>
              <div className="social">
                <a aria-label="GitHub" href={github}>
                  <Github />
                </a>
                <a aria-label="LinkedIn" href={linkedin}>
                  <Linkedin />
                </a>
                <span />
                <a href={"mailto:" + email}>{email}</a>
              </div>
            </div>
            <Art />
          </div>
          <div className="strip">
            <a href="#About">
              <Mouse size={18} /> Scroll down <ArrowDown size={15} />
            </a>
            <div>
              Full Stack Development <em>✱</em> AI & Machine Learning <em>✱</em>{" "}
              Data Science
            </div>
          </div>
        </section>
        {nav.slice(1).map((n, i) => (
          <section key={n} id={n} className="wrap block">
            <small>
              0{i + 1} / {n}
            </small>
            {i === 0 && (
              <>
                <h2>About me</h2>
                <p className="lead">
                  I’m a Computer Science and Engineering graduate who likes to
                  start with a practical question. How can a patient book a
                  visit in their own words? How can someone use a gesture to
                  join a conversation?
                </p>
                <p>
                  My internships took me from responsive web interfaces to AWS
                  and Android. I enjoy working across the interface, API and
                  data model, especially when I can test an idea with teammates
                  and learn from their feedback.
                </p>
              </>
            )}
            {i === 1 && (
              <>
                <h2>What I explore</h2>
                {interests.map(([name, desc], j) => {
                  const Icon = [Layers, BrainCircuit, ChartNoAxesCombined][j];
                  return (
                    <details key={name}>
                      <summary>
                        <Icon />
                        {name}
                        <Plus />
                      </summary>
                      <p>{desc}</p>
                    </details>
                  );
                })}
              </>
            )}
            {i === 2 && (
              <>
                <h2>Technical skills</h2>
                <div className="tabs">
                  {skills.map(([k], j) => (
                    <button
                      key={k}
                      aria-pressed={skill === j}
                      onClick={() => select(j)}
                    >
                      {k}
                    </button>
                  ))}
                </div>
                <div className="tools" key={skill}>
                  {skills[skill][1].split(", ").map((s) => (
                    <span key={s}>{s}</span>
                  ))}
                </div>
                <h3>Working together</h3>
                <p>
                  I like to sketch alternatives with teammates, question
                  assumptions and agree on a small test before we commit to a
                  solution. I break work into manageable tasks and flag blockers
                  early so others can plan around them.
                </p>
              </>
            )}
            {i === 3 && (
              <>
                <h2>Selected projects</h2>
                <div className="showcase">
                  <div className="list">
                    {projects.map(([r, t], j) => (
                      <button
                        key={r}
                        aria-pressed={j === project}
                        onClick={() => choose(j)}
                      >
                        {t}
                        <ArrowRight size={18} />
                      </button>
                    ))}
                  </div>
                  <article key={repo} aria-live="polite">
                    <div
                      className="pattern"
                      style={{
                        backgroundColor: [
                          "#ff632e",
                          "#96cdc1",
                          "#c6c8cc",
                          "#ffd770",
                        ][project % 4],
                      }}
                    >
                      {Array.from({ length: 30 }, (_, k) => (
                        <i
                          key={k}
                          style={{
                            transform:
                              "rotate(" +
                              k * (3 + project) +
                              "deg) translateX(" +
                              k * 4 +
                              "px)",
                            borderRadius: project % 2 ? "50%" : "18%",
                          }}
                        />
                      ))}
                    </div>
                    <small>{status}</small>
                    <h3>{title}</h3>
                    <b>{intro}</b>
                    <p>{detail}</p>
                    <strong>{stack}</strong>
                    <a href={github + "/" + repo}>
                      View on GitHub <ArrowUpRight size={18} />
                    </a>
                  </article>
                </div>
              </>
            )}
            {i === 4 && (
              <>
                <h2>Experience</h2>
                {jobs.map(([date, name, role, desc]) => (
                  <div key={name} className="job">
                    <strong>{date}</strong>
                    <div>
                      <h3>{name}</h3>
                      <b>{role}</b>
                      <p>{desc}</p>
                    </div>
                  </div>
                ))}
                <h3>Education</h3>
                <p>
                  B.E. in Computer Science and Engineering
                  <br />
                  AMC Engineering College, Bengaluru · 2022–2026
                </p>
                <h3>Certifications</h3>
                <p>
                  Android App Development using Generative AI — MindMatrix
                  <br />
                  AWS Internship Certification — AWS Internship Studio
                  <br />
                  Web Development Certification — Launched Global
                </p>
              </>
            )}
            {i === 5 && (
              <>
                <h2>
                  Let’s work together<em>.</em>
                </h2>
                <a className="lead" href={"mailto:" + email}>
                  {email} ↗
                </a>
                <div className="social">
                  <a href="tel:+918277365441">+91 8277365441</a>
                  <a href={github}>GitHub ↗</a>
                  <a href={linkedin}>LinkedIn ↗</a>
                </div>
              </>
            )}
          </section>
        ))}
        <section className="wrap block resume">
          <h2>Resume</h2>
          <Resume end />
        </section>
      </main>
      <footer className="wrap">
        © 2026 Ashik S P <a href="#Home">Back to top ↑</a>
      </footer>
    </>
  );
}
