import Page from "../components/Page";
import ServiceCards from "../components/ServiceCards";
import { services } from "../data/services";

export default function Services() {
  return (
    <Page title="Services">
      <div className="section"><h1 className="mb-8 text-4xl">Services</h1><ServiceCards items={services} /></div>
    </Page>
  );
}
