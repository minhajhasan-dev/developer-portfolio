import { useState } from "react";
import { FaFacebook, FaInstagram, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import { FaSquareXTwitter } from "react-icons/fa6";
import { IoLogoGithub } from "react-icons/io";
import { NavLink } from "react-router-dom";
import { WHATSAPP_NUMBER, WHATSAPP_URL } from "../site";

const FORM_ID = "349424b3fe6dc850d83efe4d81c901a4";

const socials = [
  { href: "https://github.com/minhajhasan-dev", label: "GitHub", Icon: IoLogoGithub },
  { href: "https://www.linkedin.com/in/minhajul-hasan", label: "LinkedIn", Icon: FaLinkedin },
  { href: "https://twitter.com/minhajhasan_dev", label: "X (Twitter)", Icon: FaSquareXTwitter },
  { href: "https://www.facebook.com/minhajhasan117", label: "Facebook", Icon: FaFacebook },
  { href: "https://www.instagram.com/minhaj_website_developer", label: "Instagram", Icon: FaInstagram },
];

const Footer = () => {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error
  // Set when the browser blocked the WhatsApp tab: the link to open it by hand.
  const [blockedUrl, setBlockedUrl] = useState(null);

  const onSubmit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));

    // Open WhatsApp first, straight from the click, so browsers don't block it.
    const text = [
      `Hi Minhajul, I'm ${data.name}.`,
      "",
      data.message,
      "",
      `Email: ${data.email}`,
      data.phone ? `Phone: ${data.phone}` : null,
    ]
      .filter((line) => line !== null)
      .join("\n");
    // With "noopener", window.open returns null even when the tab opens, so a
    // blocked pop-up (common in in-app browsers) couldn't be told apart.
    // Opening without it and clearing opener keeps the same protection.
    const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
    const tab = window.open(url, "_blank");
    if (tab) tab.opener = null;
    setBlockedUrl(tab ? null : url);

    // Keep the email copy as well.
    setStatus("sending");
    try {
      const res = await fetch(`https://formsubmit.co/ajax/${FORM_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("bad response");
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  };

  return (
    <footer id="contact" className="mt-32 border-t border-line">
      <div className="mx-auto grid max-w-[84rem] gap-12 px-5 py-20 md:px-10 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-6">
          <h2 className="display scroll-line text-5xl md:text-7xl">
            Have something to <span className="accent">build</span>?
          </h2>
          <p className="dim measure mt-6">
            Tell me what you have in mind, for a role or a project. I’m
            available for remote work with clients in the UK, Europe, the US,
            Canada and Australia. Messages open in WhatsApp, ready to send.
          </p>
          <a
            href={WHATSAPP_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="pill pill-quiet mt-8"
            aria-label="Chat on WhatsApp (opens in a new tab)"
          >
            <FaWhatsapp size={18} aria-hidden="true" /> Chat on WhatsApp
          </a>
          <ul className="mt-6 flex flex-wrap gap-3" aria-label="Profiles">
            {socials.map(({ href, label, Icon }) => (
              <li key={label}>
                <a
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${label} (opens in a new tab)`}
                  className="grid size-11 place-items-center rounded-full border border-line text-ink transition-colors hover:border-accent hover:text-accent"
                >
                  <Icon size={20} aria-hidden="true" />
                </a>
              </li>
            ))}
          </ul>
        </div>

        <form
          className="lg:col-span-6"
          method="POST"
          action={`https://formsubmit.co/${FORM_ID}`}
          onSubmit={onSubmit}
        >
          <input type="text" name="_honey" tabIndex={-1} autoComplete="off" className="hidden" />
          <div className="grid gap-6">
            <label className="block text-sm font-semibold">
              Name
              <input className="field mt-1 text-base font-normal" name="name" type="text" autoComplete="name" placeholder="Your name" required />
            </label>
            <label className="block text-sm font-semibold">
              Email
              <input className="field mt-1 text-base font-normal" name="email" type="email" autoComplete="email" placeholder="you@example.com" required />
            </label>
            <label className="block text-sm font-semibold">
              Phone or WhatsApp number <span className="dim font-normal">(optional)</span>
              <input className="field mt-1 text-base font-normal" name="phone" type="tel" autoComplete="tel" inputMode="tel" placeholder="+1 (555) 123-4567" />
            </label>
            <label className="block text-sm font-semibold">
              Message
              <textarea className="field mt-1 resize-y text-base font-normal" name="message" rows="4" placeholder="What are you building?" required />
            </label>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-5">
            <button type="submit" className="pill pill-primary" disabled={status === "sending"}>
              {status === "sending" ? "Sending…" : "Send message"}
            </button>
            <p role="status" aria-live="polite" className="text-sm">
              {status === "sent" &&
                (blockedUrl ? (
                  <span>
                    Your message was emailed. Your browser blocked WhatsApp, so{" "}
                    <a href={blockedUrl} target="_blank" rel="noopener noreferrer" className="textlink">
                      open WhatsApp with your message
                    </a>{" "}
                    to send it there too.
                  </span>
                ) : (
                  <span>
                    WhatsApp is open with your message. Press send there to
                    deliver it. A copy was also emailed.
                  </span>
                ))}
              {status === "error" &&
                (blockedUrl ? (
                  <span className="accent">
                    Your message didn’t send, and your browser blocked
                    WhatsApp.{" "}
                    <a href={blockedUrl} target="_blank" rel="noopener noreferrer" className="textlink">
                      Open WhatsApp with your message
                    </a>{" "}
                    instead.
                  </span>
                ) : (
                  <span className="accent">
                    The email copy didn’t send. Your WhatsApp message is still
                    ready in the other tab.
                  </span>
                ))}
            </p>
          </div>
        </form>
      </div>

      <div className="mx-auto flex max-w-[84rem] flex-wrap justify-between gap-2 px-5 pb-10 text-sm md:px-10">
        <p className="dim" suppressHydrationWarning>
          © {new Date().getFullYear()} Minhajul Hasan
        </p>
        <NavLink to="/pricing" unstable_viewTransition className="navlink -my-3 py-3 after:!bottom-2">
          Pricing
        </NavLink>
        <p className="dim">Full-stack developer</p>
      </div>
    </footer>
  );
};

export default Footer;
