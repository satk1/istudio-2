import logo from "@/assets/logo.png";
import { Instagram, Youtube, MessageCircle, Mail, MapPin, Phone, Twitter } from "lucide-react";
import { CONTACT, SOCIAL, WHATSAPP_URL } from "@/lib/constants";

const Footer = () => (
  <footer className="bg-near-black pt-16">
    <div className="mx-auto grid max-w-7xl gap-12 px-4 pb-10 md:grid-cols-3 md:px-8">
      <div>
        <div className="flex items-center gap-3">
          <img src={logo} alt="The Illu Studio" className="h-12 w-12 rounded-full object-cover ring-1 ring-[hsl(var(--gold)/0.4)]" />
          <span className="font-serif text-xl text-ivory">
            The Illu <span className="text-gold">Studio</span>
          </span>
        </div>
        <p className="mt-4 font-serif-display italic text-silver">Every Frame, Illuminated.</p>
        <p className="mt-6 text-xs text-silver/70">© 2026 The Illu Studio. All rights reserved.</p>
      </div>

      <div>
        <h4 className="font-mono-display text-xs uppercase tracking-[0.3em] text-gold">Quick Links</h4>
        <ul className="mt-4 space-y-2 text-sm text-silver">
          {[
            ["Services", "#services"],
            ["Portfolio", "#portfolio"],
            ["About", "#about"],
            ["Process", "#process"],
            ["Contact", "#contact"],
          ].map(([label, href]) => (
            <li key={href}>
              <a href={href} className="transition-colors hover:text-gold">
                {label}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div>
        <h4 className="font-mono-display text-xs uppercase tracking-[0.3em] text-gold">Contact</h4>
        <ul className="mt-4 space-y-3 text-sm text-silver">
          <li className="flex items-center gap-3">
            <Phone className="h-4 w-4 text-gold" /> {CONTACT.whatsappDisplay}
          </li>
          <li className="flex items-center gap-3">
            <Mail className="h-4 w-4 text-gold" /> {CONTACT.email}
          </li>
          <li className="flex items-center gap-3">
            <MapPin className="h-4 w-4 text-gold" /> {CONTACT.location}
          </li>
        </ul>
        <div className="mt-5 flex gap-3">
          {[
            { href: SOCIAL.instagram, Icon: Instagram, label: "Instagram" },
            { href: SOCIAL.youtube, Icon: Youtube, label: "YouTube" },
            { href: SOCIAL.x, Icon: Twitter, label: "X" },
            { href: WHATSAPP_URL, Icon: MessageCircle, label: "WhatsApp" },
          ].map(({ href, Icon, label }) => (
            <a
              key={label}
              href={href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={label}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[hsl(var(--gold)/0.3)] text-silver transition-all hover:border-gold hover:text-gold hover:shadow-[0_0_18px_hsl(var(--gold)/0.4)]"
            >
              <Icon className="h-4 w-4" />
            </a>
          ))}
        </div>
      </div>
    </div>

    <div className="h-px w-full bg-gradient-to-r from-transparent via-[hsl(var(--gold)/0.4)] to-transparent" />
    <div className="py-6 text-center text-xs text-silver/60">
      Crafted in Hyderabad with light & love.
    </div>
  </footer>
);

export default Footer;