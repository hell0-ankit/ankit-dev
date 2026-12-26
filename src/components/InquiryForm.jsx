import { useState } from "react";
import { services } from "../data/services";
import { site } from "../data/site";

export default function InquiryForm({ initialService = "", fixedService = null, id, compact = false, includeCustomInquiry = false }) {
  const [status, setStatus] = useState("");

  function send(event) {
    event.preventDefault();
    const channel = event.nativeEvent.submitter?.value || "email";
    if (!site[channel]) {
      setStatus(`The ${channel} contact is not set up yet.`);
      return;
    }

    const data = Object.fromEntries(new FormData(event.currentTarget));
    const inquiry = data.customInquiry || data.message || "No additional inquiry details provided.";
    const selectedService = services.find((service) => service.slug === data.service)?.title
      || (data.service === "custom-inquiry" ? "Custom Inquiry" : data.service || "Not sure");
    const message = encodeURIComponent(
      `Name: ${data.name}\nMobile: ${data.phone}\nEmail: ${data.email}\nService: ${selectedService}\n\nInquiry:\n${inquiry}`,
    );

    if (channel === "whatsapp") {
      window.open(`https://wa.me/${site.whatsapp}?text=${message}`, "_blank", "noopener");
    } else {
      window.location.href = `mailto:${site.email}?subject=Website%20enquiry&body=${message}`;
    }
  }

  return (
    <div id={id} className={`rounded-2xl border border-white/10 bg-site-card ${compact ? "p-5" : "p-6 sm:p-8"}`}>
      <div className={compact ? "mb-5" : "mb-6"}>
        <p className="text-xs font-bold uppercase tracking-[0.18em] text-cyan-400">Project enquiry</p>
        <h2 className={`mt-2 text-white ${compact ? "text-xl" : "text-2xl"}`}>
          {compact ? "Let’s discuss your project" : "Tell me about your project"}
        </h2>
        <p className="mt-2 text-sm leading-6 text-slate-400">
          {compact ? "Share the essentials and I’ll follow up." : "Share a few details and I’ll get back to you to discuss the next steps."}
        </p>
      </div>
      <form onSubmit={send} className={compact ? "space-y-3" : "space-y-4"}>
        <div className={compact ? "space-y-3" : "space-y-4"}>
          <label className={`field ${compact ? "text-sm" : ""}`}>Your name<input className={compact ? "py-2.5" : ""} name="name" autoComplete="name" required /></label>
          <label className={`field ${compact ? "text-sm" : ""}`}>Mobile number<input className={compact ? "py-2.5" : ""} name="phone" type="tel" inputMode="tel" autoComplete="tel" required /></label>
          <label className={`field ${compact ? "text-sm" : ""}`}>Email<input className={compact ? "py-2.5" : ""} name="email" type="email" autoComplete="email" required /></label>
        </div>
        {fixedService ? (
          <label className={`field ${compact ? "text-sm" : ""}`}>
            Service
            <input className={compact ? "py-2.5" : ""} value={fixedService.title} readOnly />
            <input type="hidden" name="service" value={fixedService.title} />
          </label>
        ) : (
          <label className={`field ${compact ? "text-sm" : ""}`}>Service
            <select className={compact ? "py-2.5" : ""} name="service" defaultValue={initialService}>
              <option value="">Not sure yet</option>
              {services.map((service) => (
                <option key={service.slug} value={service.slug}>{service.title}</option>
              ))}
              <option value="custom-inquiry">Custom Inquiry</option>
            </select>
          </label>
        )}
        {includeCustomInquiry && (
          <label className={`field ${compact ? "text-sm" : ""}`}>
            Your inquiry <span className="text-slate-500">(optional)</span>
            <textarea className={compact ? "py-2.5" : ""} name="customInquiry" rows={compact ? "4" : "5"} placeholder="Tell me what you need or ask a question." />
          </label>
        )}
        {!includeCustomInquiry && (
          <label className={`field ${compact ? "text-sm" : ""}`}>
            What do you want to build or improve?
            <textarea className={compact ? "py-2.5" : ""} name="message" rows={compact ? "4" : "5"} required />
          </label>
        )}
        <div className={`flex flex-wrap gap-2 ${compact ? "flex-col" : ""}`}>
          {site.whatsapp && (
            <button className={`btn text-center ${compact ? "w-full px-4 py-2.5 text-sm" : ""}`} type="submit" value="whatsapp">Send on WhatsApp</button>
          )}
          <button className={`btn-ghost text-center ${compact ? "w-full px-4 py-2.5 text-sm" : ""}`} type="submit" value="email">Send inquiry by email</button>
        </div>
        <p role="status" aria-live="polite" className="text-sm text-amber-300">{status}</p>
      </form>
    </div>
  );
}
