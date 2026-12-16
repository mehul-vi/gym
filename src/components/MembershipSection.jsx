import { useEffect, useState } from "react";
import { ArrowUpRight, CheckCircle2, MessageCircle, Phone, X } from "lucide-react";
import { getWhatsAppUrl, gymInfo, membershipPlans } from "../data/gymData";
import { saveMembershipApplication } from "../lib/localStorage";

const MembershipSection = () => {
  const [selectedPlan, setSelectedPlan] = useState(null);
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
  });
  const [errors, setErrors] = useState({});
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === "Escape") setSelectedPlan(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const openModal = (plan) => {
    setSelectedPlan(plan);
    setErrors({});
    setSubmitStatus(null);
  };

  const closeModal = () => {
    setSelectedPlan(null);
    setErrors({});
    setSubmitStatus(null);
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.full_name.trim() || formData.full_name.trim().length < 2) {
      nextErrors.full_name = "Please enter your full name.";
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
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate() || !selectedPlan) return;

    try {
      saveMembershipApplication({
        full_name: formData.full_name.trim(),
        phone: formData.phone.replace(/\D/g, ""),
        email: formData.email.trim(),
        plan_id: selectedPlan.id,
        plan_name: selectedPlan.name,
      });
      setSubmitStatus("success");
      setFormData({ full_name: "", phone: "", email: "" });
    } catch (error) {
      console.error("Failed to save membership enquiry", error);
      setSubmitStatus("error");
    }
  };

  return (
    <section
      id="membership"
      className="scroll-mt-20 bg-[#F3F1EC] py-20 text-[#08080A] lg:py-28"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid grid-cols-1 gap-6 pb-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-semibold uppercase tracking-[0.22em] text-orange-600">
              Membership Tiers
            </p>
            <h2 className="mt-3 font-display text-4xl font-bold uppercase leading-none tracking-tight sm:text-5xl">
              Simple Plans. Clear Access.
            </h2>
          </div>

          <p className="text-xs leading-relaxed text-zinc-600 lg:col-span-5 lg:text-right">
            <strong className="font-semibold text-[#08080A]">
              Editable Sample Pricing:
            </strong>{" "}
            Rates shown below are sample placeholders. Confirm actual monthly,
            quarterly, and annual fees at the gym desk.
          </p>
        </div>

        {/* Architectural Rule-Separated Columns (No SaaS Cards) */}
        <div className="grid grid-cols-1 divide-y divide-[#08080A]/15 border-y border-[#08080A]/20 lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {membershipPlans.map((plan) => (
            <div
              key={plan.id}
              className={`flex flex-col justify-between py-10 lg:px-8 lg:first:pl-0 lg:last:pr-0 ${
                plan.is_popular ? "relative" : ""
              }`}
            >
              <div>
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.18em]">
                  <span className="font-display font-bold text-zinc-500">
                    {plan.code} / {plan.subtitle}
                  </span>
                  {plan.is_popular && (
                    <span className="font-semibold text-orange-600">
                      Most Chosen
                    </span>
                  )}
                </div>

                <h3 className="mt-3 font-display text-3xl font-bold uppercase text-[#08080A] sm:text-4xl">
                  {plan.name}
                </h3>

                <div className="mt-6 flex items-baseline gap-2 border-b border-[#08080A]/15 pb-6">
                  <span className="font-display text-5xl font-bold tabular-nums text-[#08080A]">
                    ₹{plan.samplePrice.toLocaleString("en-IN")}
                  </span>
                  <span className="text-xs font-medium uppercase tracking-wider text-zinc-600">
                    {plan.billingLabel}
                  </span>
                </div>

                <ul className="mt-6 space-y-3 text-sm text-zinc-700">
                  {plan.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-px w-3 shrink-0 bg-orange-600"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-10 space-y-3">
                <button
                  type="button"
                  onClick={() => openModal(plan)}
                  className={`w-full px-5 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-600 ${
                    plan.is_popular
                      ? "bg-[#08080A] text-white hover:bg-orange-600"
                      : "border border-[#08080A] bg-transparent text-[#08080A] hover:bg-[#08080A] hover:text-white"
                  }`}
                >
                  Enquire — {plan.name}
                </button>

                <a
                  href={getWhatsAppUrl(
                    undefined,
                    `Hi, I want to confirm the ${plan.name} membership fee and batch timings at ROCK XTREME FITNESS 2.0.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex w-full items-center justify-center gap-1.5 py-1 text-xs font-medium uppercase tracking-wider text-zinc-600 transition-colors hover:text-orange-600"
                >
                  <span>Confirm via WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>

      {selectedPlan && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="membership-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 p-4"
          onClick={closeModal}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-md border border-white/15 bg-[#121215] p-6 text-zinc-100 sm:p-8"
          >
            <button
              type="button"
              onClick={closeModal}
              aria-label="Close membership enquiry modal"
              className="absolute top-4 right-4 p-1.5 text-zinc-400 transition-colors hover:text-white"
            >
              <X className="h-5 w-5" />
            </button>

            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-orange-500">
              Membership Enquiry
            </p>
            <h3
              id="membership-modal-title"
              className="mt-1 font-display text-3xl font-bold uppercase text-white"
            >
              {selectedPlan.name} Plan
            </h3>
            <p className="mt-1 text-xs text-zinc-400">
              Sample rate: ₹{selectedPlan.samplePrice.toLocaleString("en-IN")}{" "}
              {selectedPlan.billingLabel}. Confirm final fee at the desk.
            </p>

            {submitStatus === "success" ? (
              <div className="mt-6 space-y-4">
                <div className="flex items-start gap-3 border border-emerald-500/40 bg-emerald-500/10 p-4 text-sm text-emerald-300">
                  <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-400" />
                  <div>
                    <p className="font-semibold">Enquiry recorded.</p>
                    <p className="mt-1 text-xs text-emerald-200/80">
                      Message us on WhatsApp or call directly to confirm batch
                      timings.
                    </p>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                  <a
                    href={getWhatsAppUrl(
                      undefined,
                      `Hi, I enquired about the ${selectedPlan.name} plan at ROCK XTREME FITNESS 2.0.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 bg-orange-500 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-[#08080A] hover:bg-orange-400"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={gymInfo.phones[0].tel}
                    className="flex items-center justify-center gap-2 border border-white/20 px-4 py-3 text-xs font-semibold uppercase tracking-wider text-zinc-200 hover:border-orange-500"
                  >
                    <Phone className="h-4 w-4 text-orange-500" />
                    <span>{gymInfo.phones[0].raw}</span>
                  </a>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                {submitStatus === "error" && (
                  <p className="border border-red-500/40 bg-red-500/10 p-3 text-xs text-red-300">
                    Unable to save enquiry. Please call 9098383898 directly.
                  </p>
                )}

                <div>
                  <label
                    htmlFor="modal-full-name"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Full Name *
                  </label>
                  <input
                    id="modal-full-name"
                    type="text"
                    value={formData.full_name}
                    onChange={(e) =>
                      setFormData({ ...formData, full_name: e.target.value })
                    }
                    placeholder="Your name"
                    className="mt-1.5 w-full border-b border-zinc-700 bg-transparent py-2.5 text-sm text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none"
                  />
                  {errors.full_name && (
                    <p className="mt-1 text-xs text-red-400">
                      {errors.full_name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-phone"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Mobile Number *
                  </label>
                  <input
                    id="modal-phone"
                    type="tel"
                    inputMode="numeric"
                    value={formData.phone}
                    onChange={(e) =>
                      setFormData({ ...formData, phone: e.target.value })
                    }
                    placeholder="10-digit mobile number"
                    className="mt-1.5 w-full border-b border-zinc-700 bg-transparent py-2.5 text-sm text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="mt-1 text-xs text-red-400">{errors.phone}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-[11px] font-semibold uppercase tracking-[0.16em] text-zinc-400"
                  >
                    Email (Optional)
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    placeholder="you@example.com"
                    className="mt-1.5 w-full border-b border-zinc-700 bg-transparent py-2.5 text-sm text-white placeholder-zinc-500 focus:border-orange-500 focus:outline-none"
                  />
                  {errors.email && (
                    <p className="mt-1 text-xs text-red-400">{errors.email}</p>
                  )}
                </div>

                <button
                  type="submit"
                  className="mt-2 w-full bg-orange-500 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#08080A] transition-colors hover:bg-orange-400"
                >
                  Submit Enquiry
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </section>
  );
};

export default MembershipSection;
