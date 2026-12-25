import { Link } from "react-router-dom";
import Page from "../components/Page";
import ServiceCards from "../components/ServiceCards";
import { services } from "../data/services";
import { faqs, projects, site, testimonials } from "../data/site";

const Heading = ({ label, title, description }) => (
  <div className="mb-10 text-center">
    <p className="label">{label}</p>
    <h2 className="text-3xl md:text-4xl">{title}</h2>
    {description && <p className="mx-auto mt-4 max-w-3xl text-slate-400">{description}</p>}
  </div>
);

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

const projectPreviews = {
  "AuthorConnect Portal": "/images/web-apps.svg",
  "MarketLens Dashboard": "/images/web-apps.svg",
  NotifyHub: "/images/cms-website.svg",
};

const technologyCategories = [
  {
    name: "Frontend",
    technologies: [
      { name: "React", icon: "react/react-original.svg" },
      { name: "JavaScript", icon: "javascript/javascript-original.svg" },
      { name: "HTML5", icon: "html5/html5-original.svg" },
      { name: "CSS3", icon: "css3/css3-original.svg" },
      { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
    ],
  },
  {
    name: "Backend",
    technologies: [
      { name: "Python", icon: "python/python-original.svg" },
      { name: "Django", icon: "django/django-plain.svg" },
      { name: "DRF (Django REST Framework)", icon: "django/django-plain.svg" },
      { name: "FastAPI", icon: "fastapi/fastapi-original.svg" },
    ],
  },
  {
    name: "CMS & E-Commerce",
    technologies: [
      { name: "WordPress", icon: "wordpress/wordpress-plain.svg" },
      { name: "WooCommerce", icon: "https://cdn.simpleicons.org/woocommerce/96588A" },
      { name: "Shopify", icon: "https://cdn.simpleicons.org/shopify/7AB55C" },
    ],
  },
  {
    name: "Database & Tools",
    technologies: [
      { name: "PostgreSQL", icon: "postgresql/postgresql-original.svg" },
      { name: "Redis", icon: "redis/redis-original.svg" },
      { name: "Docker", icon: "docker/docker-original.svg" },
      { name: "Git", icon: "git/git-original.svg" },
    ],
  },
];

export default function Home() {
  return (
    <Page title="Web apps and custom software">
      <>
      <section className="section grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-16">
        <div>
          <p className="label !mb-5">Taking new freelance projects</p>
          <h1 className="text-4xl md:text-6xl">I Build Fast, Modern Websites for <span className="grad">Growing Businesses.</span></h1>
          <p className="my-6 text-lg text-slate-400">Hi, I'm Ankit—I help startups and local businesses go online with clean informative websites, CMS setups, and scalable e-commerce stores.</p>
          <div className="flex flex-wrap gap-3">
            <Link className="btn" to="/contact#contact">Let's Talk</Link>
            <a className="btn-ghost" href={site.resume || "/resume.pdf"} download>Download Resume</a>
          </div>
        </div>
        <div className="relative isolate">
          <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[2rem] bg-gradient-to-br from-blue-500/25 via-cyan-400/10 to-indigo-500/20 blur-2xl" />
          <img
            src="/images/ankit-singh-web-developer-portfolio-hero.webp"
            alt="Web developer working at a computer"
            className="aspect-[3/2] w-full rounded-2xl border border-white/15 object-cover object-center shadow-2xl shadow-blue-950/50"
          />
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 rounded-2xl bg-gradient-to-t from-[#07090f]/30 via-transparent to-cyan-200/5" />
        </div>
      </section>
      <section className="relative isolate overflow-hidden border-y border-white/5 bg-[#080b14]">
        <div aria-hidden="true" className="about-grid absolute inset-0 -z-10" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_50%,rgba(59,130,246,0.15),transparent_38%),radial-gradient(ellipse_at_90%_8%,rgba(99,102,241,0.14),transparent_36%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <div className="grid items-center gap-10 md:grid-cols-2 md:gap-14 lg:gap-16">
          <div className="relative isolate">
            <div aria-hidden="true" className="absolute -inset-4 -z-10 rounded-[2rem] bg-gradient-to-br from-indigo-500/20 via-blue-500/10 to-cyan-400/15 blur-2xl" />
            <img
              src="/images/custom-website.svg"
              alt="Illustration of a custom website interface"
              loading="lazy"
              className="w-full rounded-2xl border border-white/10 bg-[#0d1220] shadow-2xl shadow-blue-950/40"
            />
          </div>
          <div>
            <p className="label">About me</p>
            <h2 className="text-3xl leading-tight sm:text-4xl lg:text-5xl">
              Turning Business Ideas Into <span className="grad">Fast, Reliable Websites.</span>
            </h2>
            <p className="my-5 max-w-xl text-base leading-7 text-slate-300 md:text-lg">
              Hi, I'm Ankit Singh, a freelance web developer with 3+ years of industry experience. I have successfully delivered a wide range of freelance web projects for businesses and individuals, focusing on clean design, smooth performance, and on-time delivery.
            </p>
          </div>
          </div>
          <div className="mt-10 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {aboutFeatures.map((feature) => (
              <article key={feature.title} className="rounded-xl border border-slate-700/70 bg-slate-900/75 p-4 transition hover:border-cyan-400/40">
                {feature.iconSrc ? (
                  <span className="mb-3 flex h-[70px] w-[70px] items-center justify-center rounded-full border border-cyan-400/30 bg-cyan-400/5">
                    <img src={feature.iconSrc} alt="" className="h-[50px] w-[50px] object-contain" />
                  </span>
                ) : (
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="mb-3 h-6 w-6 text-cyan-300">
                    <path d={feature.icon} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
                <h3 className="mb-1 text-sm font-semibold leading-5">{feature.title}</h3>
                <p className="text-xs leading-5 text-slate-400">{feature.description}</p>
              </article>
            ))}
          </div>
          <div className="mt-6 flex justify-center">
            <Link className="btn" to="/about">Know More</Link>
          </div>
        </div>
      </section>
      <section className="section border-t border-white/5">
        <Heading
          label="Services I offer"
          title="Digital solutions for startups and businesses"
          description="Practical, reliable web solutions tailored to your business goals and ready to grow with you."
        />
        <ServiceCards items={services} />
      </section>
      <section className="relative isolate overflow-hidden border-y border-white/5 bg-[#0b0f19]">
        <div aria-hidden="true" className="about-grid absolute inset-0 -z-10" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_50%,rgba(59,130,246,0.15),transparent_38%),radial-gradient(ellipse_at_90%_8%,rgba(99,102,241,0.14),transparent_36%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <Heading
            label="MY WORK"
            title="Projects I’ve built"
            description="A selection of real-world web applications and websites delivered with clean design, reliable performance, and on-time execution."
          />
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex h-full flex-col overflow-hidden rounded-xl border border-slate-800/80 bg-[#0d131f]/80 transition hover:border-cyan-500/50"
              >
                <div className="relative aspect-video overflow-hidden rounded-t-xl">
                  <img
                    src={projectPreviews[project.title]}
                    alt={`Preview illustration for ${project.title}`}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute right-3 top-3 flex gap-2">
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} on GitHub`}
                      className="rounded-lg border border-slate-700/80 bg-[#0b0f19]/80 p-2 text-slate-200 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-cyan-400"
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5">
                        <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.4 7.9 10.9.58.1.79-.25.79-.56v-2.1c-3.22.7-3.9-1.36-3.9-1.36-.53-1.33-1.28-1.68-1.28-1.68-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.57-.29-5.27-1.28-5.27-5.7 0-1.26.45-2.3 1.19-3.11-.12-.29-.52-1.47.11-3.07 0 0 .97-.31 3.17 1.19a11 11 0 0 1 5.77 0c2.2-1.5 3.17-1.19 3.17-1.19.63 1.6.23 2.78.11 3.07.74.81 1.19 1.85 1.19 3.11 0 4.43-2.7 5.41-5.28 5.69.42.36.78 1.06.78 2.14v3.18c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
                      </svg>
                    </a>
                    <a
                      href="#"
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${project.title} live demo`}
                      className="rounded-lg border border-slate-700/80 bg-[#0b0f19]/80 p-2 text-slate-200 backdrop-blur-md transition hover:border-cyan-400/50 hover:text-cyan-400"
                    >
                      <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-5 w-5">
                        <path d="M14 3h7v7m0-7L10 14m6-2v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  </div>
                </div>
                <div className="flex flex-grow flex-col p-6">
                  <h3 className="truncate text-lg font-semibold text-white">{project.title}</h3>
                  <p className="mt-2 line-clamp-2 text-sm leading-6 text-slate-400">{project.description}</p>
                  <div className="mt-auto flex flex-wrap gap-2 pt-4">
                    {project.tech.split(",").map((tag) => (
                      <span key={tag.trim()} className="tag">{tag.trim()}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
      {testimonials.length > 0 && (
        <section className="section"><Heading label="Client reviews" title="What clients say" />
          <div className="grid gap-6 md:grid-cols-3">{testimonials.map((t) => <figure key={t.name} className="card"><blockquote>{t.quote}</blockquote><figcaption className="mt-4 text-sm">{t.name}, {t.role}</figcaption></figure>)}</div>
        </section>
      )}
      <section className="section border-t border-white/5">
        <Heading
          label="TECH STACK"
          title="Technologies I work with"
          description="The modern tools and platforms I use to build fast, scalable websites and online stores."
        />
        <div className="space-y-8">
          {technologyCategories.map((category) => (
            <div key={category.name}>
              <h3 className="mb-4 text-xs font-semibold uppercase tracking-wider text-slate-400">{category.name}</h3>
              <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                {category.technologies.map((technology) => (
                  <div
                    key={technology.name}
                    className="flex flex-col items-center justify-center gap-2 rounded-xl border border-slate-800/80 bg-[#0d131f]/80 p-4 transition duration-300 hover:-translate-y-1 hover:border-cyan-500/50"
                  >
                    <img
                      src={technology.icon.startsWith("https://")
                        ? technology.icon
                        : `https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${technology.icon}`}
                      alt={technology.name}
                      aria-label={technology.name}
                      title={technology.name}
                      loading="lazy"
                      className="h-10 w-10 object-contain md:h-12 md:w-12"
                    />
                    <span className="text-center text-xs leading-tight text-slate-300">{technology.name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>
      <section className="relative isolate overflow-hidden border-y border-white/5 bg-[#0b0f19]">
        <div aria-hidden="true" className="about-grid absolute inset-0 -z-10" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_18%_50%,rgba(59,130,246,0.12),transparent_38%),radial-gradient(ellipse_at_90%_8%,rgba(99,102,241,0.12),transparent_36%)]" />
        <div className="relative mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <Heading
            label="FAQS"
            title="Frequently Asked Questions"
            description="Quick answers to common questions about working with me, timelines, and project delivery."
          />
          <div className="mx-auto max-w-4xl space-y-3">
            {faqs.map(([question, answer]) => (
              <details
                key={question}
                className="group rounded-xl border border-slate-800/80 bg-[#0d131f]/80 p-5 transition duration-300 hover:border-cyan-400/40 open:border-cyan-400/60"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-left font-semibold text-slate-100 group-open:text-cyan-300 [&::-webkit-details-marker]:hidden">
                  {question}
                  <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="h-5 w-5 shrink-0 text-cyan-400 transition-transform group-open:rotate-45">
                    <path d="M10 4v12M4 10h12" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                  </svg>
                </summary>
                <p className="mt-4 max-w-3xl border-t border-slate-800/70 pt-4 leading-7 text-slate-400">
                  {answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>
      </>
    </Page>
  );
}
