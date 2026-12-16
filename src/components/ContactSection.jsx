import { useState } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle, Phone } from "lucide-react";
import { getWhatsAppUrl, gymInfo } from "../data/gymData";
import { saveContactInquiry } from "../lib/localStorage";

const ContactSection = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    interest: "Membership & Timings",
    message: "",
  });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);
  const [lastSubmitted, setLastSubmitted] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.name.trim() || formData.name.trim().length < 2) {
      nextErrors.name = "Enter your name (at least 2 characters).";
    }
    const cleanPhone = formData.phone.replace(/\D/g, "");
    if (!/^[6-9]\d{9}$/.test(cleanPhone)) {
      nextErrors.phone = "Enter a valid 10-digit Indian mobile number.";
    }
    if (
      formData.email.trim() &&
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())
    ) {
      nextErrors.email = "Enter a valid email address or leave blank.";
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      nextErrors.message = "Write a short message (at least 10 characters).";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    const payload = {
      name: formData.name.trim(),
      phone: formData.phone.replace(/\D/g, ""),
      email: formData.email.trim(),
      interest: formData.interest,
      message: formData.message.trim(),
    };

    try {
      saveContactInquiry(payload);
      setLastSubmitted(payload);
      setSubmitStatus("success");
      setFormData({
        name: "",
        phone: "",
        email: "",
        interest: "Membership & Timings",
        message: "",
      });
    } catch (error) {
      console.error("Failed to save enquiry", error);
      setSubmitStatus("error");
    }
  };

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-t border-white/10 bg-[#121215] text-zinc-100"
    >
      <div className="mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:py-28">
        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12">
          {/* Left Column: Unboxed Typographic Contact Hierarchy */}
          <div className="lg:col-span-5">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-500">
              Contact &amp; Location
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl">
              Visit ROCK XTREME 2.0
            </h2>

            <div className="mt-10 divide-y divide-white/10 border-t border-white/10">
              <div className="py-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Address
                </p>
                <p className="mt-2 text-base leading-relaxed text-zinc-200">
                  {gymInfo.address}
                </p>
                <a
                  href={gymInfo.mapDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-orange-500 hover:text-orange-400"
                >
                  <span>Directions on Google Maps</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>

              <div className="py-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Phone &amp; WhatsApp
                </p>
                <div className="mt-3 space-y-4">
                  {gymInfo.phones.map((phone) => (
                    <div
                      key={phone.raw}
                      className="flex flex-wrap items-center justify-between gap-3"
                    >
                      <a
                        href={phone.tel}
                        className="font-display text-2xl font-bold tabular-nums tracking-wide text-white transition-colors hover:text-orange-500"
                      >
                        {phone.raw}
                      </a>
                      <div className="flex items-center gap-2">
                        <a
                          href={phone.tel}
                          className="inline-flex items-center gap-1.5 border border-white/20 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-zinc-200 transition-colors hover:border-orange-500 hover:text-orange-500"
                        >
                          <Phone className="h-3 w-3" />
                          <span>Call</span>
                        </a>
                        <a
                          href={getWhatsAppUrl(phone.wa)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 bg-orange-500 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#08080A] transition-colors hover:bg-orange-400"
                        >
                          <MessageCircle className="h-3 w-3" />
                          <span>WhatsApp</span>
                        </a>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="py-6">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-zinc-500">
                  Timings
                </p>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {gymInfo.timingsNote}
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Minimal Underline Enquiry Form */}
          <div className="lg:col-span-7 lg:pl-8">
            <h3 className="font-display text-2xl font-bold uppercase text-white sm:text-3xl">
              Send an Enquiry
            </h3>
            <p className="mt-2 text-sm text-zinc-400">
              Ask about morning/evening batches, personal training, or trial
              visits.
            </p>

            {submitStatus === "success" && (
              <div className="mt-6 space-y-3 border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-300">
                <div className="flex items-start gap-2.5">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="font-semibold">Enquiry saved.</p>
                    <p className="mt-1 text-xs text-emerald-200/80">
                      For a faster response, forward your message straight to
                      our WhatsApp desk.
                    </p>
                  </div>
                </div>
                {lastSubmitted && (
                  <a
                    href={getWhatsAppUrl(
                      gymInfo.phones[0].wa,
                      `Hi ROCK XTREME FITNESS 2.0, my name is ${lastSubmitted.name} (${lastSubmitted.phone}). Topic: ${lastSubmitted.interest}. ${lastSubmitted.message}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-orange-500 px-4 py-2 text-xs font-semibold uppercase tracking-wider text-[#08080A] hover:bg-orange-400"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>Forward on WhatsApp</span>
                  </a>
                )}
              </div>
            )}

            {submitStatus === "error" && (
              <p className="mt-6 border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                Unable to submit right now. Please call 9098383898 or message on
                WhatsApp.
              </p>
            )}

            <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-6">
              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Full Name *
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Your name"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full border-b border-zinc-700 bg-transparent py-2.5 text-sm text-white placeholder-zinc-600 focus:border-orange-500 focus:outline-none"
                  />
                  {errors.name && (
                    <p className="mt-1 text-xs text-red-400">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="contact-phone"
                    name="phone"
                    type="tel"
                    inputMode="numeric"
                    value={formData.phone}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    aria-invalid={Boolean(errors.phone)}
                    className="mt-1.5 w-full border-b border-zinc-700 bg-transparent py-2.5 text-sm text-white placeholder-zinc-600 focus:border-orange-500 focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full border-b border-zinc-700 bg-transparent py-2.5 text-sm text-white placeholder-zinc-600 focus:border-orange-500 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-interest"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Topic
                  </label>
                  <select
                    id="contact-interest"
                    name="interest"
                    value={formData.interest}
                    onChange={handleChange}
                    className="mt-1.5 w-full border-b border-zinc-700 bg-[#121215] py-2.5 text-sm text-white focus:border-orange-500 focus:outline-none"
                  >
                    <option value="Membership & Timings">
                      Membership &amp; Timings
                    </option>
                    <option value="Strength & Weight Training">
                      Strength &amp; Weight Training
                    </option>
                    <option value="Cardio & Fat Loss">
                      Cardio &amp; Fat Loss
                    </option>
                    <option value="Personal Training">Personal Training</option>
                    <option value="Gym Visit">Gym Visit</option>
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
                >
                  Message *
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={4}
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Share your fitness goals or preferred workout time..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full resize-none border-b border-zinc-700 bg-transparent py-2.5 text-sm text-white placeholder-zinc-600 focus:border-orange-500 focus:outline-none"
                />
                {errors.message && (
                  <p className="mt-1 text-xs text-red-400">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="submit"
                  className="bg-orange-500 px-8 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#08080A] transition-colors hover:bg-orange-400 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400"
                >
                  Send Enquiry
                </button>
                <a
                  href={getWhatsAppUrl(
                    gymInfo.phones[0].wa,
                    `Hi ROCK XTREME FITNESS 2.0, I would like to enquire about ${formData.interest}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 border border-white/20 px-6 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-200 transition-colors hover:border-orange-500 hover:text-orange-500"
                >
                  <MessageCircle className="h-4 w-4 text-orange-500" />
                  <span>WhatsApp Chat</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* Full-Bleed Map Embed Strip */}
      <div className="h-72 w-full border-t border-white/10 sm:h-80">
        <iframe
          src={gymInfo.mapEmbedUrl}
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="ROCK XTREME FITNESS 2.0 Map — Utai, Chhattisgarh"
          className="h-full w-full grayscale contrast-125 transition-all duration-500 hover:grayscale-0"
        />
      </div>
    </section>
  );
};

export default ContactSection;
