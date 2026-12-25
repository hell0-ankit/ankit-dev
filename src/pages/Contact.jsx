import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import Page from "../components/Page";
import { services } from "../data/services";
import { site } from "../data/site";

export default function Contact() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState("");

  // No backend: hand the message to WhatsApp or the visitor's email app
  function send(e) {
    e.preventDefault();
    const channel = e.nativeEvent.submitter?.value || "email";
    if (!site[channel]) return setStatus(`The ${channel} contact is not set up yet.`);
    const d = Object.fromEntries(new FormData(e.currentTarget));
    const text = encodeURIComponent(`Name: ${d.name}\nEmail: ${d.email}\nService: ${d.service || "Not sure"}\n\n${d.message}`);
    if (channel === "whatsapp") window.open(`https://wa.me/${site.whatsapp}?text=${text}`, "_blank", "noopener");
    else window.location.href = `mailto:${site.email}?subject=Website%20enquiry&body=${text}`;
  }

  return (
    <Page title="Contact us">
      <div id="contact" className="section max-w-2xl">
        <h1 className="mb-6 text-4xl">Contact us</h1>
        <form onSubmit={send} className="space-y-4">
          <label className="field">Your name<input name="name" required /></label>
          <label className="field">Email<input name="email" type="email" required /></label>
          <label className="field">Service
            <select name="service" defaultValue={params.get("service") || ""}>
              <option value="">Not sure yet</option>
              {services.map((s) => <option key={s.slug} value={s.slug}>{s.title}</option>)}
            </select>
          </label>
          <label className="field">What do you want to build or improve?<textarea name="message" rows="5" required /></label>
          <div className="flex flex-wrap gap-3"><button className="btn" value="whatsapp">Send on WhatsApp</button><button className="btn" value="email">Send by email</button></div>
          <p role="status">{status}</p>
        </form>
      </div>
    </Page>
  );
}
