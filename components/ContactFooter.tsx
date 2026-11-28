import { contact, site } from "@/content/about";
import { asset } from "@/lib/asset";
import { hasTodo } from "@/lib/todo";
import { Todo } from "./Todo";
import { Eyebrow } from "./ui";

const linkCls =
  "text-[15px] text-on-navy-muted underline-offset-4 transition-colors duration-200 ease-out hover:text-on-navy hover:underline decoration-gold-400";

export function ContactFooter() {
  return (
    <footer id="contact" aria-labelledby="contact-title" className="on-navy bg-navy-900 text-on-navy band-y">
      <div className="container-page">
        <Eyebrow as="h2" onNavy>
          <span id="contact-title">Contact</span>
        </Eyebrow>
        <p className="mt-6">
          <a
            href={`mailto:${contact.email}`}
            className="font-serif text-[clamp(26px,5.6vw,48px)] leading-[1.15] tracking-[-0.015em] text-on-navy underline decoration-gold-400 decoration-2 underline-offset-[10px] [overflow-wrap:anywhere] transition-colors duration-200 hover:text-gold-400"
          >
            {contact.email}
          </a>
        </p>

        <div className="mt-16 flex flex-col gap-6 border-t border-navy-line pt-8 sm:flex-row sm:items-center sm:justify-between">
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2" aria-label="Elsewhere">
            <li>
              <a href={contact.github} className={linkCls} rel="me noopener noreferrer">
                GitHub
              </a>
            </li>
            <li aria-hidden className="text-navy-line">·</li>
            <li>
              {hasTodo(contact.linkedin) ? (
                <span className="inline-flex items-center gap-2 text-[15px] text-on-navy-muted">
                  LinkedIn <Todo>{contact.linkedin}</Todo>
                </span>
              ) : (
                <a href={contact.linkedin} className={linkCls} rel="me noopener noreferrer">
                  LinkedIn
                </a>
              )}
            </li>
            <li aria-hidden className="text-navy-line">·</li>
            <li>
              <a href={asset(site.cvPath)} download className={linkCls}>
                CV <span className="sr-only">(PDF download)</span>
              </a>
            </li>
          </ul>
          <p className="text-[13px] text-on-navy-muted">
            © {site.copyrightYear} {site.name} · {site.location}
          </p>
        </div>
      </div>
    </footer>
  );
}
