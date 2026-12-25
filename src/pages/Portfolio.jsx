import { Link } from "react-router-dom";
import Page from "../components/Page";
import { projects } from "../data/site";

export default function Portfolio() {
  return (
    <Page title="Portfolio">
      <div className="section">
        <h1 className="mb-8 text-4xl">Our work</h1>
        {projects.length === 0 && <p>Case studies are being prepared. <Link className="underline" to="/contact">Ask us for relevant work samples.</Link></p>}
        <div className="grid gap-5 md:grid-cols-3">
          {projects.map((p) => (
            <article key={p.title} className="card">
              {p.image && <img src={p.image} alt={`Screenshot of ${p.title}`} loading="lazy" className="mb-4 rounded-lg" />}
              <h2 className="text-xl">{p.title}</h2><p className="my-2">{p.description}</p><p className="text-sm text-cyan-400">{p.tech}</p>
              <div className="mt-3 flex gap-4 underline">{p.live && <a href={p.live}>Live demo</a>}{p.caseStudy && <a href={p.caseStudy}>Case study</a>}</div>
            </article>
          ))}
        </div>
      </div>
    </Page>
  );
}
