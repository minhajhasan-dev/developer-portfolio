import PropTypes from "prop-types";
import { useEffect, useState } from "react";
import { FaWhatsapp } from "react-icons/fa";
import pricing from "../data/pricing.json";
import { WHATSAPP_URL } from "../site";

// Every price, plan and FAQ answer on this page is in src/data/pricing.json.
// Prices are in US dollars only.
const { founding, starter, plans, addOns, carePlans, paymentMethods, faqs } = pricing;

const money = (n) => `$${n.toLocaleString("en-US")}`;

// How many $30 customers cover a Launch site, for the "pays for itself" line.
const launch = plans.find((p) => p.id === "launch");
const customersToPayBack = Math.ceil(launch.price / 30);

const included = [
  ["Free homepage mockup", "You see it before you pay anything."],
  ["Fixed price", "Agreed in writing before we start."],
  ["You own it", "Your domain, content and code, once paid in full."],
  ["30 days of free fixes", "Counted from the day you launch."],
  ["A short training video", "So you can update your own site."],
  ["You talk to the developer", "That’s me. No account managers."],
];

const paymentSteps = [
  ["$0", "To start. Your homepage mockup is free."],
  ["50%", "When you approve the design."],
  ["50%", "When your site is ready to go live."],
];

const sectionClass = "grid gap-6 border-t border-line pt-8 lg:grid-cols-12";
const sectionTitle = "display text-3xl md:text-4xl lg:col-span-3";

// A WhatsApp chat with the first message already written.
const Cta = ({ children, message, className = "pill-primary" }) => (
  <a
    href={`${WHATSAPP_URL}?text=${encodeURIComponent(message)}`}
    target="_blank"
    rel="noopener noreferrer"
    className={`pill justify-center text-center !leading-tight ${className}`}
  >
    <FaWhatsapp size={18} className="shrink-0" aria-hidden="true" />
    {children}
    <span className="sr-only"> on WhatsApp (opens in a new tab)</span>
  </a>
);

Cta.propTypes = {
  children: PropTypes.node.isRequired,
  message: PropTypes.string.isRequired,
  className: PropTypes.string,
};

const mockupMessage = "Hi Minhajul, I’d like my free homepage mockup.";

const Pricing = () => {
  const [footerVisible, setFooterVisible] = useState(false);

  // The phone's bottom bar steps aside when the footer arrives.
  useEffect(() => {
    const footer = document.getElementById("contact");
    if (!footer || typeof IntersectionObserver === "undefined") return;
    const io = new IntersectionObserver(([entry]) => setFooterVisible(entry.isIntersecting));
    io.observe(footer);
    return () => io.disconnect();
  }, []);

  return (
    <div className="mx-auto max-w-[84rem] px-5 pt-10 md:px-10 md:pt-16">
      <header className="max-w-5xl">
        <p className="dim enter mb-4 font-semibold">Founding client prices. No hourly surprises.</p>
        <h1 className="display text-5xl md:text-7xl">
          <span className="line">
            <span>
              A website that brings you <span className="accent">customers</span> — for one fixed price.
            </span>
          </span>
        </h1>
        <p className="dim measure enter mt-6 text-lg" style={{ "--d": "120ms" }}>
          Websites from {money(starter.price)}. See exactly what you pay before
          we start. I’ll even design your homepage free first, so you can judge
          the work before spending anything.
        </p>
        <div className="enter mt-8" style={{ "--d": "240ms" }}>
          <Cta message={mockupMessage}>Get my free homepage mockup</Cta>
          <p className="dim mt-4 text-sm">
            Nothing to pay until you approve the design · 50% then · 50% at launch
          </p>
        </div>
      </header>

      <section className="mt-16" aria-labelledby="plans-title">
        <h2 id="plans-title" className="sr-only">
          Packages
        </h2>

        <div className="grid gap-4 rounded-[10px] border border-line bg-raise p-6 md:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <h3 className="display text-3xl">Founding client prices</h3>
            <p className="accent mt-1 font-semibold">
              {founding.left} of {founding.places} places left
            </p>
          </div>
          <p className="measure lg:col-span-8">
            I’m a new business, so my first {founding.places} clients get these
            prices. In return I ask for a short testimonial, a Google review,
            permission to show your site in my portfolio, and a small “Website by
            Minhaj” link in your footer. Prices go up after that.
          </p>
        </div>

        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.id}
              aria-labelledby={`plan-${plan.id}`}
              className={`flex flex-col rounded-[10px] p-6 md:p-8 lg:p-6 xl:p-8 ${
                plan.badge ? "border-2 border-accent bg-raise" : "border border-line"
              }`}
            >
              <div className="flex min-h-8 flex-wrap items-center justify-between gap-2">
                <h3 id={`plan-${plan.id}`} className="display text-3xl">
                  {plan.name}
                </h3>
                {plan.badge && (
                  <p className="rounded-full bg-accent px-3 py-1 text-sm font-semibold text-[color:var(--accent-ink)]">
                    {plan.badge}
                  </p>
                )}
              </div>
              <p className="dim mt-3 lg:min-h-[3.4rem]">{plan.summary}</p>
              <div className="mt-6">
                <p className="display flex h-14 items-end whitespace-nowrap text-5xl tabular-nums">
                  <span>
                    {plan.from && <span className="dim mr-2 font-sans text-base tracking-normal">From</span>}
                    {money(plan.price)}
                  </span>
                </p>
                <p className="dim mt-1 text-sm">
                  {plan.from ? "One fixed price, scoped with you" : "One-time price"}
                </p>
              </div>
              <div className="mt-4 grow border-t border-line pt-6">
                {plan.intro && <p className="mb-3 font-semibold">{plan.intro}</p>}
                <ul className="feature-list grid gap-2">
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
              </div>
              <Cta
                className={`mt-8 w-full !px-3 ${plan.badge ? "pill-primary" : "pill-quiet"}`}
                message={
                  plan.from
                    ? "Hi Minhajul, I’d like to book a free scoping call for a web app or online store."
                    : `Hi Minhajul, I’d like my free homepage mockup. I’m looking at the ${plan.name} package.`
                }
              >
                {plan.from ? "Book a free scoping call" : "Get my free homepage mockup"}
              </Cta>
            </article>
          ))}
        </div>

        <article
          aria-labelledby="plan-starter"
          className="mt-6 grid gap-6 rounded-[10px] border border-line p-6 md:p-8 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-4">
            <h3 id="plan-starter" className="display text-3xl">
              {starter.name}
            </h3>
            <p className="dim mt-3">{starter.summary}</p>
            <p className="display mt-5 text-5xl tabular-nums">{money(starter.price)}</p>
            <p className="dim mt-1 text-sm">One-time price</p>
          </div>
          <ul className="feature-list grid gap-2 lg:col-span-5">
            {starter.features.map((f) => (
              <li key={f}>{f}</li>
            ))}
          </ul>
          <div className="lg:col-span-3">
            <Cta
              className="pill-quiet w-full !px-3"
              message="Hi Minhajul, I’d like my free homepage mockup. I’m looking at the Starter package."
            >
              Get my free mockup
            </Cta>
          </div>
        </article>

        <p className="measure mt-8 text-lg">
          <strong>Does it pay for itself?</strong> If your average customer is
          worth $30, {customersToPayBack} extra customers pay for a Launch site.
        </p>
      </section>

      <div className="mt-20 grid gap-16">
        <section className={sectionClass} aria-labelledby="included-title">
          <h2 id="included-title" className={sectionTitle}>
            Every project includes
          </h2>
          <dl className="grid gap-x-10 gap-y-8 sm:grid-cols-2 lg:col-span-9 xl:grid-cols-3">
            {included.map(([name, text]) => (
              <div key={name}>
                <dt className="display text-2xl">{name}</dt>
                <dd className="dim mt-1">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section className={sectionClass} aria-labelledby="payment-title">
          <h2 id="payment-title" className={sectionTitle}>
            How payment works
          </h2>
          <div className="lg:col-span-9">
            <ol className="grid gap-8 sm:grid-cols-3">
              {paymentSteps.map(([share, when]) => (
                <li key={when}>
                  <p className="display text-4xl">{share}</p>
                  <p className="dim mt-1">{when}</p>
                </li>
              ))}
            </ol>
            <p className="dim mt-6 text-sm">
              Your site goes onto your domain when the final payment arrives.
            </p>
            <div className="measure mt-8 rounded-[10px] border border-line bg-raise p-6">
              <h3 className="display text-2xl">The guarantee</h3>
              <p className="mt-2">
                If you don’t love the design, you pay nothing. If I miss the
                agreed launch date, your first month of care is free.
              </p>
            </div>
          </div>
        </section>

        <section className={sectionClass} aria-labelledby="pay-title">
          <div className="lg:col-span-3">
            <h2 id="pay-title" className="display text-3xl md:text-4xl">
              How to pay
            </h2>
            <p className="dim mt-3">All prices are in US dollars.</p>
          </div>
          <div className="lg:col-span-9">
            <ul className="grid gap-6 sm:grid-cols-2">
              {paymentMethods.map(({ name, url, how, text }) => (
                <li key={name} className="flex flex-col rounded-[10px] border border-line p-6">
                  <p className="dim text-sm font-semibold">{how}</p>
                  <h3 className="display mt-1 text-3xl">{name}</h3>
                  <p className="mt-3 grow">{text}</p>
                  <a
                    href={url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="textlink tap mt-2 self-start"
                  >
                    About {name}
                    <span className="sr-only"> (opens in a new tab)</span>
                  </a>
                </li>
              ))}
            </ul>
            <p className="dim measure mt-6">
              I send the account details with each invoice, so you never copy
              them from a website. Prefer another way to pay? Ask me.
            </p>
          </div>
        </section>

        <section className={sectionClass} aria-labelledby="addons-title">
          <div className="lg:col-span-3">
            <h2 id="addons-title" className="display text-3xl md:text-4xl">
              Add-ons
            </h2>
            <p className="dim mt-3">One-time prices.</p>
          </div>
          <ul className="grid gap-x-10 sm:grid-cols-2 lg:col-span-9">
            {addOns.map(({ name, price }) => (
              <li key={name} className="flex items-baseline justify-between gap-4 border-b border-line py-4">
                <span>{name}</span>
                <span className="display whitespace-nowrap text-2xl tabular-nums">+{money(price)}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className={sectionClass} aria-labelledby="care-title">
          <h2 id="care-title" className={sectionTitle}>
            Care plans
          </h2>
          <div className="lg:col-span-9">
            <div className="grid gap-10 sm:grid-cols-2">
              {carePlans.map((plan) => (
                <div key={plan.name}>
                  <h3 className="display text-2xl">{plan.name}</h3>
                  <p className="mt-2 whitespace-nowrap">
                    <span className="display text-4xl tabular-nums">{money(plan.perMonth)}</span>
                    <span className="dim">/mo</span>
                  </p>
                  <p className="dim mt-1 text-sm">
                    or {money(plan.perYear)} a year, two months free
                  </p>
                  {plan.intro && <p className="mt-4 font-semibold">{plan.intro}</p>}
                  <ul className="feature-list mt-4 grid gap-2">
                    {plan.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
            <p className="dim mt-8">
              Optional, paid monthly or yearly by invoice. Cancel anytime after
              launch — your site stays yours.
            </p>
          </div>
        </section>

        <section className={sectionClass} aria-labelledby="pricing-faq-title">
          <h2 id="pricing-faq-title" className={sectionTitle}>
            Questions about price
          </h2>
          <div className="lg:col-span-9">
            {/* A shared name keeps one answer open at a time. */}
            {faqs.map(({ q, a }) => (
              <details key={q} name="pricing-faq" className="group border-b border-line">
                <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-4 py-4 [&::-webkit-details-marker]:hidden">
                  <h3 className="display text-2xl">{q}</h3>
                  <span aria-hidden="true" className="accent text-2xl leading-none group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="measure pb-5">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="border-t border-line pt-12" aria-labelledby="unsure-title">
          <h2 id="unsure-title" className="display scroll-line text-4xl md:text-6xl">
            Not sure which one <span className="accent">fits</span>?
          </h2>
          <p className="dim measure mt-5 text-lg">
            Tell me about your business and I’ll reply with the right option and
            a free homepage mockup — no pressure, no obligation.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Cta className="pill-primary" message="Hi Minhajul, I’m not sure which package fits my business. Here’s what I do:">
              Get my free homepage mockup
            </Cta>
            <Cta
              className="pill-quiet"
              message="Hi Minhajul, I’d like a website, but I have a budget in mind. I’m comfortable spending around:"
            >
              Tell me your budget
            </Cta>
          </div>
          <p className="dim measure mt-4 text-sm">
            Budget is tight? Say what you’re comfortable with and I’ll tell you
            honestly what it gets you.
          </p>
        </section>
      </div>

      {/* Phones only. It hides at the footer, so it never covers the form. */}
      <div
        className={`buybar fixed inset-x-0 bottom-0 z-30 border-t border-line bg-bg px-5 pt-3 pb-[max(0.75rem,env(safe-area-inset-bottom))] transition-[transform,visibility] duration-300 motion-reduce:transition-none md:hidden ${
          footerVisible ? "invisible translate-y-full" : ""
        }`}
      >
        <Cta className="pill-primary w-full" message={mockupMessage}>
          Get my free mockup
        </Cta>
      </div>
    </div>
  );
};

export default Pricing;
