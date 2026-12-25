import { Link, useParams } from "react-router-dom";
import NotFound from "./NotFound";
import Page from "../components/Page";
import ServiceCards from "../components/ServiceCards";
import { services } from "../data/services";

const steps = ["Discuss your goal", "Agree scope, timeline and price", "Do the work with regular reviews", "Hand over and support"];

export default function ServiceDetail() {
  const { slug } = useParams();
  const index = services.findIndex((s) => s.slug === slug);
  if (index === -1) return <NotFound />;
  const service = services[index];
  const related = [1, 2, 3].map((n) => services[(index + n) % services.length]);

  return (
    <Page title={service.title}>
      <section className="bg-white/5">
        <div className="section">
          <Link to="/services" className="underline">All services</Link>
          <h1 className="my-4 max-w-3xl text-4xl md:text-5xl">{service.title}</h1>
          <p className="mb-6 max-w-2xl text-lg">{service.summary}</p>
          <img src={service.image} alt="" className="mb-6 w-full max-w-2xl rounded-2xl" />
          <Link className="btn" to={`/contact?service=${slug}`}>Ask about this service</Link>
        </div>
      </section>
      <div className="section grid gap-10 md:grid-cols-2">
        <div>
          <h2 className="mb-3 text-2xl">Best for</h2>
          <p className="mb-8">{service.bestFor}</p>
          <h2 className="mb-4 text-2xl">What you get</h2>
          <ul className="space-y-3">{service.benefits.map((b) => <li key={b} className="card">{b}</li>)}</ul>
          <h2 className="mb-3 mt-8 text-2xl">What we need from you</h2>
          <p>{service.need}</p>
        </div>
        <div>
          <h2 className="mb-4 text-2xl">How it works</h2>
          <ol className="list-decimal space-y-4 pl-5">{steps.map((s) => <li key={s}>{s}</li>)}</ol>
        </div>
      </div>
      <section className="section"><h2 className="mb-6 text-2xl">Related services</h2><ServiceCards items={related} /></section>
    </Page>
  );
}
