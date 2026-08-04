"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const inputCls =
  "w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder:text-steel/50 outline-none transition-all duration-300 focus:border-cyan-300/60 focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(0,229,255,0.08)]";

export function ContactForm() {
  const [sent, setSent] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState("");
  const [message, setMessage] = useState("");

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Website inquiry${service ? ` — ${service}` : ""}`);
    const body = encodeURIComponent(`Name: ${name}\nPhone: ${phone}\nEmail: ${email}\nService: ${service}\n\nMessage:\n${message}`);
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  if (sent) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex h-full flex-col items-center justify-center py-16 text-center"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
          className="grid h-20 w-20 place-items-center rounded-full border border-cyan-300/40 bg-cyan-400/15 text-cyan-300 shadow-[0_0_40px_rgba(0,229,255,0.3)]"
        >
          <CheckCircle2 size={38} />
        </motion.div>
        <h3 className="mt-6 font-display text-2xl font-semibold text-white">Message drafted.</h3>
        <p className="mt-3 max-w-sm text-sm leading-relaxed text-steel">
          Your email app just opened with everything pre-filled for {site.email}. Hit send — or skip the email and call
          us directly for the fastest response.
        </p>
        <a
          href={`tel:${site.phone}`}
          className="mt-7 rounded-full border border-cyan-300/40 bg-cyan-400/10 px-7 py-3 text-sm font-semibold text-cyan-200 transition-all hover:bg-cyan-400/20 hover:text-white"
        >
          Call {site.phoneDisplay}
        </a>
      </motion.div>
    );
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="ct-name" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
            Full Name
          </label>
          <input id="ct-name" required className={inputCls} placeholder="Jane Cooper" value={name} onChange={(e) => setName(e.target.value)} />
        </div>
        <div>
          <label htmlFor="ct-phone" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
            Phone
          </label>
          <input id="ct-phone" required className={inputCls} placeholder="(317) 555-0123" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
        </div>
      </div>
      <div>
        <label htmlFor="ct-email" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
          Email
        </label>
        <input id="ct-email" required className={inputCls} placeholder="jane@email.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
      </div>
      <div>
        <label htmlFor="ct-service" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
          What can we help with?
        </label>
        <select
          id="ct-service"
          className={cn(inputCls, "appearance-none", !service && "text-steel/50")}
          value={service}
          onChange={(e) => setService(e.target.value)}
        >
          <option value="" className="bg-[#0a1019] text-white">Select a service…</option>
          {["Tire Services", "Brake Repair", "Engine Diagnostics", "Oil Change", "Wheel Alignment", "Suspension", "Battery Replacement", "Fleet Services", "Something else"].map((s) => (
            <option key={s} value={s} className="bg-[#0a1019] text-white">
              {s}
            </option>
          ))}
        </select>
      </div>
      <div>
        <label htmlFor="ct-msg" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
          Message
        </label>
        <textarea
          id="ct-msg"
          required
          className={cn(inputCls, "min-h-[140px] resize-y")}
          placeholder="Tell us about the noise, the light, or the plan…"
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
      </div>
      <button
        type="submit"
        className="flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-blue-600 px-8 py-4 text-sm font-bold text-[#04060b] shadow-[0_8px_30px_-6px_rgba(0,180,255,0.5)] transition-all hover:brightness-110"
      >
        Send Message <Send size={16} />
      </button>
    </form>
  );
}
