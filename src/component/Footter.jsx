import React from "react";
import { ArrowUp, Facebook, Github, Mail, MapPin, MessageSquare, Phone } from "lucide-react";

const CONTACTS = [
  { icon: MapPin, text: "TP.HCM, Việt Nam" },
  { icon: Phone, text: "0869 122 385", href: "tel:+84869122385" },
  { icon: Mail, text: "nguyendinhdo2k4@gmail.com", href: "mailto:nguyendinhdo2k4@gmail.com" },
];

const SOCIALS = [
  { icon: Github, label: "GitHub", href: "https://github.com/nguyendinhdo148" },
  { icon: Facebook, label: "Facebook", href: "https://www.facebook.com/nguyen.inh.o.284334/" },
  { icon: MessageSquare, label: "Zalo", href: "https://zalo.me/0869122385" },
  { icon: Mail, label: "Email", href: "mailto:nguyendinhdo2k4@gmail.com" },
];

export const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative w-full scroll-mt-24 border-t border-foreground/15 bg-background/70 backdrop-blur-sm">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8 md:py-10 flex flex-col md:flex-row md:items-end md:justify-between gap-6 text-center md:text-left">
        <div>
          <p className="font-display text-2xl font-medium text-foreground">Nguyễn Đình Đô</p>
          <p className="mt-0.5 text-sm text-foreground/60">
            Phân tích yêu cầu &amp; tối ưu quy trình
          </p>
          <ul className="mt-4 flex flex-wrap justify-center md:justify-start gap-x-5 gap-y-2 text-sm text-foreground/75">
            {CONTACTS.map(({ icon, text, href }) => {
              const Icon = icon;
              return (
              <li key={text} className="inline-flex items-center gap-1.5">
                <Icon className="w-4 h-4 text-primary shrink-0" />
                {href ? (
                  <a href={href} className="hover:text-primary transition-colors">
                    {text}
                  </a>
                ) : (
                  text
                )}
              </li>
              );
            })}
          </ul>
        </div>

        <div className="flex justify-center gap-2">
          {SOCIALS.map(({ icon, label, href }) => {
            const Icon = icon;
            return (
            <a
              key={label}
              href={href}
              target={href.startsWith("http") ? "_blank" : undefined}
              rel="noopener noreferrer"
              aria-label={label}
              title={label}
              className="w-10 h-10 rounded-full grid place-items-center border border-foreground/20 text-foreground/80 transition-all hover:border-primary hover:bg-primary hover:text-primary-foreground hover:-translate-y-0.5"
            >
              <Icon className="w-4 h-4" />
            </a>
            );
          })}
        </div>
      </div>

      <div className="border-t border-foreground/10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-4 flex items-center justify-between gap-4 text-xs text-foreground/55">
          <p>© {year} Nguyễn Đình Đô</p>
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
            className="inline-flex items-center gap-1 hover:text-primary transition-colors"
          >
            Lên đầu trang <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
