import Page from "../components/Page";
import { Link } from "react-router-dom";
import { services } from "../data/services";

export default function Services() {
  return (
    <Page title="Services">
      <>
        <section className="relative isolate overflow-hidden border-b border-white/5">
          <div aria-hidden="true" className="about-grid absolute inset-0 -z-10 opacity-80" />
          <div aria-hidden="true" className="absolute -left-28 top-20 -z-10 h-72 w-72 rounded-full bg-blue-500/10 blur-3xl" />
          <div className="mx-auto max-w-6xl px-5 py-16 lg:py-24">
            <div className="grid items-end gap-10 lg:grid-cols-[1fr_0.45fr]">
              <div>
                <p className="label">Services</p>
                <h1 className="max-w-4xl text-4xl leading-tight sm:text-5xl lg:text-6xl">
                  Practical digital services built around <span className="grad">your business.</span>
                </h1>
                <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
                  From a focused landing page to a complete web application, I help businesses plan, build, launch and maintain dependable digital products.
                </p>
              </div>
              <div className="relative isolate">
                <div aria-hidden="true" className="absolute -inset-3 -z-10 rounded-[1.5rem] bg-gradient-to-br from-blue-500/20 via-cyan-400/10 to-indigo-500/20 blur-xl" />
                <img
                  src="/images/services-consultation.png"
                  alt="Team discussing a digital product around a computer"
                  className="aspect-[4/3] w-full rounded-2xl border border-white/15 object-cover shadow-2xl shadow-black/30"
                />
                <div className="absolute bottom-4 left-4 rounded-lg border border-white/15 bg-site-section/90 px-4 py-3 backdrop-blur">
                  <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Project planning</p>
                  <p className="mt-1 text-xs text-slate-300">Clear scope. Regular feedback.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <div className="mb-10 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">What I can build</p>
              <h2 className="mt-3 text-3xl sm:text-4xl">Choose the right solution</h2>
            </div>
            <p className="max-w-md text-sm leading-6 text-slate-400">
              Not sure which option fits? Send me a brief description of your idea and I’ll recommend the simplest, most practical approach.
            </p>
          </div>

          <div className="border-t border-slate-800">
            {services.map((service, index) => (
              <article
                key={service.slug}
                className="grid gap-6 border-b border-slate-800 py-8 md:grid-cols-[56px_190px_1fr_auto] md:items-center lg:gap-8"
              >
                <span className="number-badge">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Link
                  to={`/services/${service.slug}`}
                  aria-label={`View details for ${service.title}`}
                  className="block overflow-hidden rounded-xl"
                >
                  <img
                    src={service.image}
                    alt={`${service.title} illustration`}
                    loading="lazy"
                    className="aspect-[16/10] w-full rounded-xl border border-white/10 bg-site-panel object-cover transition duration-300 hover:scale-[1.03]"
                  />
                </Link>
                <div>
                  <h3 className="text-xl text-white transition hover:text-cyan-300 sm:text-2xl">
                    <Link to={`/services/${service.slug}`}>{service.title}</Link>
                  </h3>
                  <p className="mt-2 max-w-2xl text-sm leading-6 text-slate-400">{service.summary}</p>
                  <div className="mt-3 flex flex-wrap gap-2">
                    {service.tags.map((tag) => (
                      <span key={tag} className="rounded-full border border-cyan-400/25 bg-cyan-400/5 px-2.5 py-1 text-xs font-medium text-cyan-200">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
                <Link
                  to={`/services/${service.slug}`}
                  className="inline-flex h-11 w-fit items-center justify-center rounded-lg border border-slate-700 px-4 text-sm font-semibold text-slate-200 transition hover:border-cyan-400 hover:text-cyan-300"
                >
                  View details
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="relative isolate overflow-hidden border-y border-white/5 bg-site-panel-deep">
          <div aria-hidden="true" className="about-grid absolute inset-0 -z-10" />
          <div className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
            <div className="grid gap-10 lg:grid-cols-[0.7fr_1.3fr]">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">Working together</p>
                <h2 className="mt-3 text-3xl leading-tight sm:text-4xl">A straightforward process, from idea to launch</h2>
              </div>
              <ol className="grid gap-px overflow-hidden rounded-xl border border-slate-800 bg-slate-800 sm:grid-cols-2">
                {[
                  ["01", "Understand", "We discuss your goals, users, content and the problem your website or application needs to solve."],
                  ["02", "Plan", "I confirm the scope, required features, page structure, timeline and a clear fixed estimate."],
                  ["03", "Build", "The project is developed in stages with previews and regular feedback, so changes are caught early."],
                  ["04", "Launch", "We test the finished website, prepare it for launch and provide guidance for using or maintaining it."],
                ].map(([number, title, description]) => (
                  <li key={number} className="bg-site-panel p-6">
                    <div className="mb-5 flex items-center gap-3">
                      <span className="number-badge">{number}</span>
                      <h3 className="text-lg text-white">{title}</h3>
                    </div>
                    <p className="text-sm leading-6 text-slate-400">{description}</p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        <section className="mx-auto max-w-6xl px-5 py-16 lg:py-20">
          <div className="grid gap-10 border-y border-slate-800 py-10 md:grid-cols-[0.8fr_1.2fr]">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">Why work with me</p>
              <h2 className="mt-3 text-3xl leading-tight">One person, complete ownership</h2>
            </div>
            <div className="grid gap-8 sm:grid-cols-2">
              {[
                ["Clear communication", "You talk directly with the developer throughout the project."],
                ["Practical solutions", "Recommendations stay focused on your budget and real business needs."],
                ["Clean delivery", "Your files, access and source code are properly handed over."],
                ["Post-launch support", "I remain available for fixes, updates and future improvements."],
              ].map(([title, description]) => (
                <div key={title} className="border-l border-slate-700 pl-5">
                  <h3 className="font-semibold text-white">{title}</h3>
                  <p className="mt-2 text-sm leading-6 text-slate-400">{description}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-16 flex flex-col gap-6 rounded-2xl border border-cyan-400/20 bg-gradient-to-r from-blue-950/70 to-cyan-950/30 p-6 sm:p-8 md:flex-row md:items-center md:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-300">Have a project in mind?</p>
              <h2 className="mt-2 text-2xl sm:text-3xl">Let’s turn it into a working website.</h2>
            </div>
            <Link className="btn shrink-0" to="/contact">Start a conversation</Link>
          </div>
        </section>
      </>
    </Page>
  );
}
