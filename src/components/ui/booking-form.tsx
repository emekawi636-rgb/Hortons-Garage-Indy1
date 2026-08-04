"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, Calendar, Check, CheckCircle2, Phone, Send } from "lucide-react";
import { useMemo, useState } from "react";
import { services, vehicleOptions } from "@/lib/data";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";
import { Icon } from "./icon";

const steps = ["Service", "Vehicle", "Schedule", "Contact"];

const times = ["8:30 AM", "10:00 AM", "11:30 AM", "1:00 PM", "2:30 PM", "4:00 PM", "5:00 PM"];

function nextDays(n: number) {
  const out: { label: string; full: string; iso: string; weekday: number }[] = [];
  const d = new Date();
  let added = 0;
  while (added < n) {
    d.setDate(d.getDate() + 1);
    const wd = d.getDay();
    if (wd === 0 || wd === 6) continue;
    out.push({
      label: d.toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" }),
      full: d.toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }),
      iso: d.toISOString().slice(0, 10),
      weekday: wd,
    });
    added++;
  }
  return out;
}

const inputCls =
  "w-full rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3.5 text-sm text-white placeholder:text-steel/50 outline-none transition-all duration-300 focus:border-cyan-300/60 focus:bg-white/[0.06] focus:shadow-[0_0_0_3px_rgba(0,229,255,0.08)]";

export function BookingForm() {
  const days = useMemo(() => nextDays(14), []);
  const [step, setStep] = useState(0);
  const [service, setService] = useState("");
  const [vehicleType, setVehicleType] = useState("Sedan / Coupe");
  const [year, setYear] = useState("");
  const [make, setMake] = useState("");
  const [model, setModel] = useState("");
  const [date, setDate] = useState("");
  const [time, setTime] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [done, setDone] = useState(false);

  const selectedService = services.find((s) => s.slug === service);

  const canNext =
    (step === 0 && !!service) ||
    (step === 1 && year && make && model) ||
    (step === 2 && date && time) ||
    (step === 3 && name && phone);

  const next = () => setStep((s) => Math.min(s + 1, 3));
  const back = () => setStep((s) => Math.max(s - 1, 0));

  const submit = () => {
    const subject = encodeURIComponent(`Service Request — ${selectedService?.title}`);
    const body = encodeURIComponent(
      `New booking request\n\nService: ${selectedService?.title}\nVehicle: ${year} ${make} ${model} (${vehicleType})\nPreferred: ${date ? new Date(date + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : ""} at ${time}\nName: ${name}\nPhone: ${phone}\nEmail: ${email}\nNotes: ${notes}`
    );
    window.location.href = `mailto:${site.email}?subject=${subject}&body=${body}`;
    setDone(true);
  };

  return (
    <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-white/[0.025] backdrop-blur">
      <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-400/10 blur-[100px]" />
      <div className="tick-line pointer-events-none absolute inset-x-0 top-0 h-12" />

      {!done ? (
        <div className="relative p-6 md:p-10">
          <div className="mb-9">
            <div className="flex items-center justify-between">
              {steps.map((s, i) => (
                <div key={s} className="flex flex-1 items-center last:flex-none">
                  <div className="flex flex-col items-center gap-2">
                    <span
                      className={cn(
                        "grid h-10 w-10 place-items-center rounded-full border font-mono text-xs transition-all duration-500",
                        i < step
                          ? "border-cyan-300 bg-cyan-400/20 text-cyan-200"
                          : i === step
                            ? "border-cyan-300/70 bg-cyan-400/10 text-cyan-200 shadow-[0_0_20px_rgba(0,229,255,0.25)]"
                            : "border-white/12 bg-white/[0.03] text-steel"
                      )}
                    >
                      {i < step ? <Check size={15} /> : i + 1}
                    </span>
                    <span
                      className={cn(
                        "hidden font-mono text-[10px] uppercase tracking-[0.2em] sm:block",
                        i <= step ? "text-cyan-200" : "text-steel/60"
                      )}
                    >
                      {s}
                    </span>
                  </div>
                  {i < steps.length - 1 && (
                    <div className="mx-2 mb-0 h-px flex-1 bg-white/10 sm:mb-5">
                      <motion.div
                        className="h-px bg-gradient-to-r from-cyan-400 to-blue-500"
                        animate={{ width: i < step ? "100%" : "0%" }}
                        transition={{ duration: 0.5 }}
                      />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={step}
              initial={{ opacity: 0, x: 32, filter: "blur(6px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: -32, filter: "blur(6px)" }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              {step === 0 && (
                <div className="grid gap-3 sm:grid-cols-2">
                  {services.map((s) => (
                    <button
                      key={s.slug}
                      onClick={() => setService(s.slug)}
                      className={cn(
                        "group flex items-center gap-4 rounded-2xl border p-4 text-left transition-all duration-300",
                        service === s.slug
                          ? "border-cyan-300/60 bg-cyan-400/10 shadow-[0_0_24px_rgba(0,229,255,0.12)]"
                          : "border-white/10 bg-white/[0.03] hover:border-white/25"
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-11 w-11 shrink-0 place-items-center rounded-xl transition-all",
                          service === s.slug ? "bg-cyan-400/20 text-cyan-200" : "bg-white/[0.05] text-steel"
                        )}
                      >
                        <Icon name={s.icon} size={20} />
                      </span>
                      <span className="min-w-0">
                        <span className="block truncate text-sm font-semibold text-white">{s.title}</span>
                        <span className="mt-0.5 block font-mono text-[11px] uppercase tracking-[0.15em] text-steel">
                          {s.duration}
                        </span>
                      </span>
                    </button>
                  ))}
                </div>
              )}

              {step === 1 && (
                <div className="space-y-4">
                  <div>
                    <label className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                      Vehicle Type
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {vehicleOptions.map((v) => (
                        <button
                          key={v}
                          onClick={() => setVehicleType(v)}
                          className={cn(
                            "rounded-full border px-4 py-2 text-xs font-medium transition-all",
                            vehicleType === v
                              ? "border-cyan-300/60 bg-cyan-400/10 text-cyan-200"
                              : "border-white/10 bg-white/[0.03] text-steel hover:border-white/25 hover:text-white"
                          )}
                        >
                          {v}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div className="grid gap-4 sm:grid-cols-3">
                    <div>
                      <label htmlFor="bk-year" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                        Year
                      </label>
                      <input id="bk-year" className={inputCls} placeholder="2019" inputMode="numeric" value={year} onChange={(e) => setYear(e.target.value)} />
                    </div>
                    <div>
                      <label htmlFor="bk-make" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                        Make
                      </label>
                      <input id="bk-make" className={inputCls} placeholder="Ford" value={make} onChange={(e) => setMake(e.target.value)} />
                    </div>
                    <div>
                      <label htmlFor="bk-model" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                        Model
                      </label>
                      <input id="bk-model" className={inputCls} placeholder="F-150" value={model} onChange={(e) => setModel(e.target.value)} />
                    </div>
                  </div>
                </div>
              )}

              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <label className="mb-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                      <Calendar size={14} className="text-cyan-300" /> Preferred Day
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {days.map((d) => (
                        <button
                          key={d.iso}
                          onClick={() => setDate(d.iso)}
                          className={cn(
                            "flex min-w-[104px] flex-col items-center rounded-xl border px-3 py-3 transition-all duration-300",
                            date === d.iso
                              ? "border-cyan-300/70 bg-cyan-400/10 shadow-[0_0_20px_rgba(0,229,255,0.15)]"
                              : "border-white/10 bg-white/[0.03] hover:border-white/25"
                          )}
                        >
                          <span className={cn("font-mono text-[10px] uppercase tracking-[0.15em]", date === d.iso ? "text-cyan-200" : "text-steel")}>
                            {d.label.split(" ")[0]}
                          </span>
                          <span className={cn("mt-1 font-display text-sm font-semibold", date === d.iso ? "text-white" : "text-platinum")}>
                            {d.label.split(" ")[1]} {d.label.split(" ")[2]}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="mb-3 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                      Preferred Time
                    </label>
                    <div className="flex flex-wrap gap-2">
                      {times.map((t) => (
                        <button
                          key={t}
                          onClick={() => setTime(t)}
                          className={cn(
                            "rounded-xl border px-4 py-2.5 font-mono text-xs transition-all duration-300",
                            time === t
                              ? "border-cyan-300/70 bg-cyan-400/10 text-cyan-200 shadow-[0_0_16px_rgba(0,229,255,0.15)]"
                              : "border-white/10 bg-white/[0.03] text-steel hover:border-white/25 hover:text-white"
                          )}
                        >
                          {t}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {step === 3 && (
                <div className="space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label htmlFor="bk-name" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                        Full Name
                      </label>
                      <input id="bk-name" className={inputCls} placeholder="Jane Cooper" value={name} onChange={(e) => setName(e.target.value)} />
                    </div>
                    <div>
                      <label htmlFor="bk-phone" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                        Phone
                      </label>
                      <input id="bk-phone" className={inputCls} placeholder="(317) 555-0123" type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} />
                    </div>
                  </div>
                  <div>
                    <label htmlFor="bk-email" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                      Email <span className="text-steel/50">(optional)</span>
                    </label>
                    <input id="bk-email" className={inputCls} placeholder="jane@email.com" type="email" value={email} onChange={(e) => setEmail(e.target.value)} />
                  </div>
                  <div>
                    <label htmlFor="bk-notes" className="mb-2 block font-mono text-[11px] uppercase tracking-[0.2em] text-steel">
                      Anything we should know? <span className="text-steel/50">(optional)</span>
                    </label>
                    <textarea id="bk-notes" className={cn(inputCls, "min-h-[110px] resize-y")} placeholder="Noises, lights, symptoms, or preferred pickup time…" value={notes} onChange={(e) => setNotes(e.target.value)} />
                  </div>
                </div>
              )}
            </motion.div>
          </AnimatePresence>

          <div className="mt-9 flex items-center justify-between gap-4">
            <button
              onClick={back}
              className={cn(
                "flex items-center gap-2 rounded-full border border-white/12 bg-white/[0.03] px-5 py-3 text-sm font-medium text-steel transition-all hover:border-white/25 hover:text-white",
                step === 0 && "pointer-events-none opacity-0"
              )}
            >
              <ArrowLeft size={16} /> Back
            </button>
            {step < 3 ? (
              <button
                onClick={next}
                disabled={!canNext}
                className={cn(
                  "flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold transition-all",
                  canNext
                    ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-[#04060b] shadow-[0_8px_30px_-6px_rgba(0,180,255,0.5)] hover:brightness-110"
                    : "cursor-not-allowed border border-white/10 bg-white/[0.03] text-steel/50"
                )}
              >
                Continue <ArrowRight size={16} />
              </button>
            ) : (
              <button
                onClick={submit}
                disabled={!canNext}
                className={cn(
                  "flex items-center gap-2 rounded-full px-7 py-3 text-sm font-bold transition-all",
                  canNext
                    ? "bg-gradient-to-r from-cyan-400 to-blue-600 text-[#04060b] shadow-[0_8px_30px_-6px_rgba(0,180,255,0.5)] hover:brightness-110"
                    : "cursor-not-allowed border border-white/10 bg-white/[0.03] text-steel/50"
                )}
              >
                Request Appointment <Send size={16} />
              </button>
            )}
          </div>
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          className="relative flex flex-col items-center px-6 py-20 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, damping: 14, delay: 0.1 }}
            className="grid h-20 w-20 place-items-center rounded-full border border-cyan-300/40 bg-cyan-400/15 text-cyan-300 shadow-[0_0_40px_rgba(0,229,255,0.3)]"
          >
            <CheckCircle2 size={38} />
          </motion.div>
          <h3 className="mt-6 font-display text-3xl font-semibold text-white">Request received.</h3>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-steel">
            Thanks {name.split(" ")[0] || "friend"} — we&apos;ve opened a request for{" "}
            <span className="text-cyan-200">{selectedService?.title}</span> on{" "}
            <span className="text-cyan-200">{date ? new Date(date + "T00:00:00").toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric" }) : ""}</span> at{" "}
            <span className="text-cyan-200">{time}</span>. A technician will confirm by phone shortly. Need it faster?
          </p>
          <a
            href={`tel:${site.phone}`}
            className="mt-8 flex items-center gap-2 rounded-full border border-cyan-300/40 bg-cyan-400/10 px-7 py-3 text-sm font-semibold text-cyan-200 transition-all hover:bg-cyan-400/20 hover:text-white"
          >
            <Phone size={16} /> Call {site.phoneDisplay}
          </a>
        </motion.div>
      )}
    </div>
  );
}
