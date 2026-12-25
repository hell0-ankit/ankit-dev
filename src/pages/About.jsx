import Page from "../components/Page";
import { site } from "../data/site";

export default function About() {
  return (
    <Page title="About us">
      <div className="section max-w-3xl space-y-8">
        <div><h1 className="mb-4 text-4xl">About us</h1><p>{site.name} brings design, development and marketing together, so your website and campaigns pull in the same direction.</p></div>
        <div><h2 className="text-2xl">Mission</h2><p>Give small businesses dependable digital tools and honest advice.</p></div>
        <div><h2 className="text-2xl">Vision</h2><p>To be the long-term digital partner clients are glad to recommend.</p></div>
        <div><h2 className="text-2xl">Our approach</h2><p>Discovery, planning, design, build, launch and support, with review links along the way.</p></div>
        <div><h2 className="text-2xl">Skills</h2><p>HTML, Tailwind CSS, JavaScript, React, WordPress, Python, Django, PostgreSQL, UI design, SEO and paid campaigns.</p></div>
      </div>
    </Page>
  );
}
