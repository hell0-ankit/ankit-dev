import Page from "../components/Page";

const aboutFeatures = [
  {
    title: "3+ Years Experience",
    description: "Proven track record delivering successful freelance web projects.",
    iconSrc: "/images/icons/3-years_experience.png",
  },
  {
    title: "On-Time Delivery",
    description: "Clear timelines and dependable delivery without delays.",
    iconSrc: "/images/icons/on-time-delivery.png",
  },
  {
    title: "Direct Communication",
    description: "Talk directly with me from planning to final launch.",
    iconSrc: "/images/icons/direct-communication.png",
  },
  {
    title: "Full Ownership",
    description: "You get complete access to your website, domain, and hosting.",
    iconSrc: "/images/icons/full-ownership.png",
  },
];

const resumeSkills = [
  { name: "Backend", items: "Python, Django, DRF, FastAPI, Django ORM, REST APIs, JWT" },
  { name: "Database & Tools", items: "PostgreSQL, Redis, Docker, Git, GitHub, Linux, Postman, Swagger" },
  { name: "Front-end", items: "HTML, CSS, Tailwind CSS" },
];

const experience = [
  {
    role: "Backend Developer (Python/Django)",
    company: "Johnnette Technologies Pvt. Ltd.",
    location: "Noida",
    period: "Feb 2026 - Present",
    points: [
      "Built REST APIs for a monolithic web application using Python, Django and DRF.",
      "Added JWT authentication and role-based access control.",
      "Created database models and serializers using Django ORM and PostgreSQL.",
      "Containerized applications with Docker and tested APIs using Postman and Swagger.",
    ],
  },
  {
    role: "Web Developer",
    company: "Mate Biz Pvt. Ltd",
    location: "Delhi",
    period: "Mar 2025 - Jan 2026",
    points: ["Built responsive UI components using HTML, CSS and Tailwind CSS."],
  },
];

const projects = [
  {
    title: "Stock Market Data Platform",
    type: "Personal Project",
    stack: "Python, Django, DRF, FastAPI, PostgreSQL, Redis, Celery, Docker",
    points: [
      "Built DRF APIs for authentication, user management and stock watchlists.",
      "Integrated FastAPI live-data endpoints with Pydantic validation and JWT authentication.",
      "Used Celery and Redis for background fetching and caching historical PostgreSQL data.",
    ],
  },
  {
    title: "Human Resource Management System",
    type: "Team Project",
    stack: "Python, Django, DRF, PostgreSQL, Git / GitHub",
    points: [
      "Developed APIs to create, view and update employee records.",
      "Built document statistics APIs for pending, verified and rejected records.",
    ],
  },
];

export default function About() {
  return (
    <Page title="About me">
      <section className="relative isolate overflow-hidden border-y border-white/5 bg-site-section">
        <div aria-hidden="true" className="about-grid absolute inset-0 -z-10" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-about-glow" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-16">
            <div className="relative isolate">
              <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 via-blue-500/10 to-cyan-400/15 blur-2xl" />
              <img
                src="/images/services-consultation.png"
                alt="Illustration of a custom website interface"
                loading="lazy"
                className="w-full rounded-2xl border border-white/10 bg-site-image shadow-2xl shadow-blue-950/40"
              />
            </div>
            <div>
              <p className="label">About me</p>
              <h1 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">
                Turning Business Ideas Into <span className="grad">Fast, Reliable Websites.</span>
              </h1>
              <p className="my-5 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
                Hi, I'm Ankit Singh, a freelance web developer with 3+ years of industry experience. I have successfully delivered a wide range of freelance web projects for businesses and individuals, focusing on clean design, smooth performance, and on-time delivery.
              </p>
            </div>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {aboutFeatures.map((feature) => (
              <article key={feature.title} className="rounded-xl border border-slate-700/70 bg-slate-900/75 p-4 transition hover:border-cyan-400/40">
                <span className="mb-3 flex h-[70px] w-[70px] items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/5">
                  <img src={feature.iconSrc} alt="" className="h-[50px] w-[50px] object-contain" />
                </span>
                <h2 className="mb-1 text-sm font-semibold leading-5">{feature.title}</h2>
                <p className="text-xs leading-5 text-slate-400">{feature.description}</p>
              </article>
            ))}
          </div>
          <section className="mt-14">
            <div className="mb-5 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-400">Curriculum Vitae</p>
                <h2 className="mt-2 text-3xl text-white sm:text-4xl">Experience &amp; Skills</h2>
              </div>
              <div className="flex gap-3">
                <a className="btn" href="/ankit_singh.pdf" download>Download CV</a>
                <a className="btn-ghost" href="/ankit_singh.pdf" target="_blank" rel="noopener noreferrer">Open PDF</a>
              </div>
            </div>

            <div className="overflow-hidden border border-slate-600/60 bg-site-paper text-slate-900 shadow-resume-paper">
              <header className="border-b-2 border-slate-800 px-5 py-7 sm:px-9 sm:py-9">
                <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <h3 className="font-serif text-4xl leading-none sm:text-5xl">Ankit Singh</h3>
                    <p className="mt-3 text-sm font-bold uppercase tracking-[0.12em] text-slate-700">
                      Python Backend Engineer
                    </p>
                  </div>
                  <address className="not-italic text-sm leading-6 text-slate-600 sm:text-right">
                    <div>Noida, Uttar Pradesh, India</div>
                    <a className="block underline decoration-slate-400 underline-offset-4 hover:text-slate-950" href="mailto:ankitbohra660@gmail.com">ankitbohra660@gmail.com</a>
                    <div>+91 7827298687</div>
                  </address>
                </div>
              </header>

              <div className="grid md:grid-cols-[minmax(0,1fr)_240px]">
                <div className="px-5 py-7 sm:px-9 sm:py-9">
                  <section>
                    <h4 className="border-b border-slate-400 pb-2 text-xs font-bold uppercase tracking-[0.18em]">Professional Summary</h4>
                    <p className="mt-4 text-[15px] leading-7 text-slate-700">
                      Python Backend Engineer with 1+ years of development experience, focused on Django, DRF and FastAPI. Experienced in REST API development, JWT authentication, PostgreSQL, Docker, Redis and Celery, with hands-on knowledge of monolithic and modular application structures.
                    </p>
                  </section>

                  <section className="mt-8">
                    <h4 className="border-b border-slate-400 pb-2 text-xs font-bold uppercase tracking-[0.18em]">Work Experience</h4>
                    <div className="mt-5 space-y-7">
                      {experience.map((job) => (
                        <article key={`${job.company}-${job.role}`}>
                          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                            <div>
                              <h5 className="text-base font-bold text-slate-950">{job.role}</h5>
                              <p className="mt-0.5 text-sm font-semibold text-slate-700">{job.company}, {job.location}</p>
                            </div>
                            <p className="shrink-0 text-xs text-slate-600">{job.period}</p>
                          </div>
                          <ul className="mt-3 space-y-1.5 text-[14px] leading-6 text-slate-700">
                            {job.points.map((point) => (
                              <li key={point} className="pl-4 -indent-4">— {point}</li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  </section>

                  <section className="mt-8">
                    <h4 className="border-b border-slate-400 pb-2 text-xs font-bold uppercase tracking-[0.18em]">Selected Projects</h4>
                    <div className="mt-5 space-y-6">
                      {projects.map((project) => (
                        <article key={project.title}>
                          <div className="flex flex-col gap-1 sm:flex-row sm:items-baseline sm:justify-between">
                            <h5 className="text-base font-bold text-slate-950">{project.title}</h5>
                            <p className="text-xs font-semibold text-slate-500">{project.type}</p>
                          </div>
                          <p className="mt-1 text-xs leading-5 text-slate-600">{project.stack}</p>
                          <ul className="mt-2 space-y-1.5 text-[14px] leading-6 text-slate-700">
                            {project.points.map((point) => (
                              <li key={point} className="pl-4 -indent-4">— {point}</li>
                            ))}
                          </ul>
                        </article>
                      ))}
                    </div>
                  </section>
                </div>

                <aside className="border-t border-slate-400/70 bg-slate-200/55 px-5 py-7 sm:px-7 md:border-l md:border-t-0 md:py-9">
                  <section>
                    <h4 className="border-b border-slate-400 pb-2 text-xs font-bold uppercase tracking-[0.18em]">Technical Skills</h4>
                    <div className="mt-4 space-y-5">
                      {resumeSkills.map((skill) => (
                        <div key={skill.name}>
                          <h5 className="text-sm font-bold text-slate-950">{skill.name}</h5>
                          <p className="mt-1 text-[13px] leading-5 text-slate-700">{skill.items}</p>
                        </div>
                      ))}
                    </div>
                  </section>

                  <section className="mt-8">
                    <h4 className="border-b border-slate-400 pb-2 text-xs font-bold uppercase tracking-[0.18em]">Education</h4>
                    <div className="mt-4">
                      <h5 className="text-sm font-bold leading-5 text-slate-950">Master of Computer Applications</h5>
                      <p className="mt-1 text-[13px] leading-5 text-slate-700">Graphic Era (Deemed to be University)</p>
                      <p className="mt-1 text-xs leading-5 text-slate-600">Pursuing · Expected 2027<br />Distance Learning</p>
                    </div>
                  </section>

                  <section className="mt-8">
                    <h4 className="border-b border-slate-400 pb-2 text-xs font-bold uppercase tracking-[0.18em]">Certification</h4>
                    <div className="mt-4">
                      <h5 className="text-sm font-bold leading-5 text-slate-950">Web Development</h5>
                      <p className="mt-1 text-[13px] leading-5 text-slate-700">Ducat – The IT Training School</p>
                    </div>
                  </section>

                  <section className="mt-8">
                    <h4 className="border-b border-slate-400 pb-2 text-xs font-bold uppercase tracking-[0.18em]">Availability</h4>
                    <p className="mt-4 text-[13px] leading-5 text-slate-700">Open to backend development opportunities and relocation.</p>
                  </section>
                </aside>
              </div>
            </div>
          </section>
        </div>
      </section>
    </Page>
  );
}
