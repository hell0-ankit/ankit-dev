import { useSearchParams } from "react-router-dom";
import InquiryForm from "../components/InquiryForm";
import Page from "../components/Page";
import { site } from "../data/site";

const nextSteps = [
  ["01", "Share the idea", "Tell me what you want to build, improve or make easier for your business."],
  ["02", "Discuss the scope", "We’ll clarify the requirements, priorities, timeline and a suitable approach."],
  ["03", "Get a clear proposal", "You’ll receive the next steps and a project estimate before any work begins."],
];

export default function Contact() {
  const [params] = useSearchParams();

  return (
    <Page title="Contact">
      <>
        <section className="relative isolate overflow-hidden border-b border-white/5 bg-site-section">
          <img
            src="/images/services-consultation.png"
            alt=""
            aria-hidden="true"
            className="absolute inset-0 -z-20 h-full w-full object-cover object-center"
          />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-site-body/95 via-site-body/85 to-site-body/65" />
          <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-t from-site-body/60 via-transparent to-site-body/25" />
          <div className="section grid gap-12 py-16 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:py-20">
            <div>
              <p className="label">Contact</p>
              <h1 className="max-w-xl text-4xl leading-tight sm:text-5xl">
                Let’s talk about <span className="grad">your next project.</span>
              </h1>
              <p className="description mt-5 max-w-xl leading-7 text-slate-300">
                Have an idea for a website, online store or web application? Share a few details and I’ll help you work out a practical way to move forward.
              </p>

              <div className="mt-8 rounded-xl border border-slate-800 bg-site-panel/80 p-5">
                <p className="text-xs font-bold uppercase tracking-[0.16em] text-cyan-400">Email</p>
                <a className="mt-2 inline-block font-semibold text-white transition hover:text-cyan-300" href={`mailto:${site.email}`}>
                  {site.email}
                </a>
                <p className="description mt-2 leading-6 text-slate-400">
                  Prefer email? You can write directly, or use the form and send your project details by email.
                </p>
              </div>

              <div className="mt-10">
                <h2 className="text-xl font-bold text-white">What happens next?</h2>
                <ol className="mt-5 space-y-5">
                  {nextSteps.map(([number, title, description]) => (
                    <li key={number} className="flex gap-4">
                      <span className="number-badge">{number}</span>
                      <div>
                        <h3 className="font-semibold text-white">{title}</h3>
                        <p className="description mt-1 leading-6 text-slate-400">{description}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </div>
            </div>

            <div id="contact" className="self-start">
              <InquiryForm initialService={params.get("service") || ""} includeCustomInquiry />
              <p className="description mt-4 px-1 leading-6 text-slate-500">
                This form opens your email app to send the enquiry; it does not save information on this website.
              </p>
            </div>
          </div>
        </section>

        <section className="section">
          <div className="grid gap-8 border-y border-slate-800 py-8 sm:grid-cols-3">
            {[
              ["Clear scope", "We’ll agree what’s included before development starts."],
              ["Honest estimate", "Pricing is based on the agreed requirements and project scope."],
              ["Direct communication", "Discuss your project directly with the person building it."],
            ].map(([title, description]) => (
              <div key={title} className="sm:border-l sm:border-slate-800 sm:pl-6 first:sm:border-0 first:sm:pl-0">
                <h2 className="font-semibold text-white">{title}</h2>
                <p className="description mt-2 leading-6 text-slate-400">{description}</p>
              </div>
            ))}
          </div>
        </section>
      </>
    </Page>
  );
}
