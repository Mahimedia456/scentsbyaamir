import logo from "../../assets/logo.png";

export default function Footer() {
  return (
    <footer className="border-t border-[#d4af37]/10 bg-[#080808] py-20">
      <div className="luxury-container grid gap-12 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr]">
        <div>
          <img src={logo} alt="Scents by Aamir" className="h-14 w-auto" />

          <p className="mt-7 max-w-sm text-sm leading-7 text-white/55">
            Luxury inspired fragrances crafted for people who want an invisible
            identity, long-lasting impression and premium scent presence.
          </p>

          <div className="mt-8 flex gap-4">
            <SocialIcon href="#" label="Website">
              <GlobeSvg />
            </SocialIcon>

            <SocialIcon href="#" label="Instagram">
              <InstagramSvg />
            </SocialIcon>

            <SocialIcon href="mailto:info@scentsbyaamir.com" label="Email">
              <MailSvg />
            </SocialIcon>
          </div>
        </div>

        <FooterLinks
          title="Explore"
          links={[
            { label: "Shop", href: "/shop" },
            { label: "Men", href: "/category/men" },
            { label: "Women", href: "/category/women" },
            { label: "Unisex", href: "/category/unisex" },
            { label: "Tester Boxes", href: "/shop" },
          ]}
        />

        <FooterLinks
          title="Service"
          links={[
            { label: "Order Tracking", href: "/order-tracking" },
            { label: "Contact Us", href: "/contact-us" },
            { label: "FAQ", href: "/faq" },
            { label: "Shipping Policy", href: "/shipping-policy" },
          ]}
        />

        <div>
          <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-[#d4af37]">
            Private Access
          </h4>

          <p className="mt-5 text-sm leading-7 text-white/55">
            Join for new drops, perfume recommendations and exclusive offers.
          </p>

          <form className="mt-7 flex border-b border-white/20 pb-2">
            <input
              type="email"
              placeholder="Email address"
              className="min-w-0 flex-1 bg-transparent text-sm text-white outline-none placeholder:text-white/35"
            />

            <button
              type="button"
              className="text-xs font-bold uppercase tracking-[0.22em] text-[#d4af37]"
            >
              Join
            </button>
          </form>
        </div>
      </div>

      <div className="luxury-container mt-14 border-t border-white/10 pt-7 text-xs uppercase tracking-[0.25em] text-white/35">
        © {new Date().getFullYear()} Scents by Aamir. Crafted for the
        discerning.
      </div>
    </footer>
  );
}

function FooterLinks({ title, links }) {
  return (
    <div>
      <h4 className="text-xs font-bold uppercase tracking-[0.3em] text-white">
        {title}
      </h4>

      <ul className="mt-6 space-y-4">
        {links.map((link) => (
          <li key={link.label}>
            <a
              href={link.href}
              className="text-sm text-white/50 transition hover:text-[#d4af37]"
            >
              {link.label}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialIcon({ children, href, label }) {
  return (
    <a
      href={href}
      aria-label={label}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-[#d4af37]/25 text-[#d4af37] transition hover:bg-[#d4af37] hover:text-black"
    >
      {children}
    </a>
  );
}

function GlobeSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <path d="M2 12h20" />
      <path d="M12 2a15.3 15.3 0 0 1 0 20" />
      <path d="M12 2a15.3 15.3 0 0 0 0 20" />
    </svg>
  );
}

function InstagramSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
    </svg>
  );
}

function MailSvg() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <rect x="3" y="5" width="18" height="14" rx="2" />
      <path d="m3 7 9 6 9-6" />
    </svg>
  );
}