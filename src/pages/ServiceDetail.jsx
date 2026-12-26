import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";
import Page from "../components/Page";
import InquiryForm from "../components/InquiryForm";
import ServiceCards from "../components/ServiceCards";
import { services } from "../data/services";

const steps = [
  ["Discuss", "We talk through your goals, audience and what you need the service to do."],
  ["Plan", "We confirm the scope, required content, timeline and estimate before work begins."],
  ["Build", "I develop the agreed solution and share progress for your feedback."],
  ["Launch", "We review the finished work and I hand over the relevant access and guidance."],
];

export default function ServiceDetail() {
  const { slug } = useParams();
  const index = services.findIndex((s) => s.slug === slug);
  if (index === -1) return <NotFound />;
  const service = services[index];
  const related = [1, 2, 3].map((n) => services[(index + n) % services.length]);

  return (
    <Page title={service.title}>
      <>
        <section className="relative isolate min-h-[560px] overflow-hidden border-b border-white/5 bg-site-section lg:min-h-[620px]">
          <img
            src={service.bannerImage || service.image}
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-site-body via-site-body/90 to-site-body/40" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-site-body/75 via-transparent to-site-body/20" />
          <div className="section relative flex min-h-[560px] items-center py-16 lg:min-h-[620px]">
            <div className="w-full">
              <Link to="/services" className="text-sm font-medium text-slate-300 transition hover:text-cyan-300">
                <span aria-hidden="true">←</span> All services
              </Link>
              <div className="mt-8 max-w-3xl">
                <p className="label">Service details</p>
                <h1 className="my-3 text-4xl md:text-5xl lg:text-6xl">{service.title}</h1>
                <p className="description max-w-2xl leading-7 text-slate-200">{service.summary}</p>
                <div className="mt-5 flex flex-wrap gap-2" aria-label={`${service.title} highlights`}>
                  {service.tags.map((tag) => (
                    <span key={tag} className="rounded-full border border-cyan-300/35 bg-site-body/70 px-3 py-1.5 text-sm font-semibold text-cyan-100 backdrop-blur-sm">
                      {tag}
                    </span>
                  ))}
                </div>
                <a className="btn mt-7" href="#service-inquiry">Ask about this service</a>
              </div>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_360px] lg:gap-14">
            <div className="space-y-12">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">Overview</p>
                <h2 className="mt-3 text-3xl">A solution shaped around your goals</h2>
                <p className="description mt-4 max-w-3xl leading-7 text-slate-300">{service.overview}</p>
                <div className="mt-8 border-l-2 border-cyan-400/50 pl-5">
                  <h3 className="text-lg font-semibold text-white">Who this is for</h3>
                  <p className="description mt-2 leading-7 text-slate-400">{service.bestFor}</p>
                </div>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">What’s included</p>
                <ul className="mt-5 space-y-4">
                  {service.included.map((item) => (
                    <li key={item} className="description flex items-start gap-3 border-b border-slate-800 pb-4 leading-6 text-slate-300 last:border-0">
                      <span aria-hidden="true" className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-cyan-400/10 text-xs font-bold text-cyan-300">✓</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">How we work</p>
                <h2 className="mt-3 text-3xl">A clear process, start to finish</h2>
                <ol className="mt-6 grid gap-6 sm:grid-cols-2">
                  {steps.map(([title, description], stepIndex) => (
                    <li key={title} className="border-t border-slate-700 pt-4">
                      <span className="number-badge">{String(stepIndex + 1).padStart(2, "0")}</span>
                      <h3 className="mt-2 text-lg text-white">{title}</h3>
                      <p className="description mt-2 leading-6 text-slate-400">{description}</p>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="border-t border-slate-800 pt-6">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">Before we start</p>
                <h2 className="mt-3 text-2xl">What to have ready</h2>
                <p className="description mt-3 leading-7 text-slate-400">{service.need}</p>
                <p className="description mt-3 leading-6 text-slate-500">
                  You don’t need everything ready to get in touch. We can clarify the scope and materials together.
                </p>
              </div>
            </div>

            <aside className="self-start lg:sticky lg:top-6">
              <InquiryForm id="service-inquiry" fixedService={service} compact />
            </aside>
          </div>
        </section>

        <section className="section pt-0">
          {service.quotation && (
            <div className="mb-12 flex flex-col gap-5 border-y border-slate-800 py-7 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">Sample document</p>
                <h2 className="mt-2 text-xl text-white">Sample quotation</h2>
                <p className="description mt-2 max-w-2xl leading-6 text-slate-400">
                  This is a sample quotation for reference, not pricing for this specific service. Final scope and pricing are confirmed after discussing your project.
                </p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-3">
                <a className="btn" href={service.quotation} target="_blank" rel="noopener noreferrer">View sample</a>
                <a className="btn-ghost" href={service.quotation} download>Download sample</a>
              </div>
            </div>
          )}
          <h2 className="mb-6 text-2xl">Related services</h2>
          <ServiceCards items={related} />
        </section>
      </>
    </Page>
  );
}
