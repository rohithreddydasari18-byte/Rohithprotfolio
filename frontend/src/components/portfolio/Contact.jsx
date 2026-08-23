import { useState } from "react";
import { Mail, Phone, Linkedin, Github, Instagram, Send, Loader2 } from "lucide-react";
import { Reveal, ChapterMark } from "./Reveal";
import { profile } from "@/data";

const inputCls =
  "w-full border-b border-border bg-transparent py-3 text-base text-foreground placeholder:text-muted-foreground/60 focus:border-primary focus:outline-none transition-colors duration-300";

export const Contact = () => {
  const [status, setStatus] = useState("idle");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus("loading");
    const data = new FormData(e.target);
    try {
      const res = await fetch("https://formspree.io/f/xyegadyw", {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });
      if (res.ok) {
        setStatus("success");
        e.target.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section
      id="contact"
      data-testid="contact-section"
      className="border-t border-border/60 py-24 md:py-32"
    >
      <div className="mx-auto grid max-w-6xl grid-cols-1 gap-14 px-6 md:grid-cols-12">
        <div className="md:col-span-5">
          <Reveal>
            <ChapterMark number="07" label="Contact" />
            <h2 className="mt-6 font-display text-3xl font-medium tracking-tight md:text-4xl">
              Let&apos;s build something{" "}
              <span className="text-primary">measurable</span>
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-muted-foreground md:text-base">
              Open to conversations around AI operations, model evaluation, data
              analytics, and collaboration.
            </p>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-10 space-y-4">
              <a
                data-testid="contact-email-link"
                href={`mailto:${profile.email}`}
                className="group flex items-center gap-3 text-sm text-muted-foreground transition-colors duration-300 hover:text-primary md:text-base"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-primary">
                  <Mail size={15} />
                </span>
                {profile.email}
              </a>
              <a
                data-testid="contact-phone-link"
                href={`tel:${profile.phone.replace(/\s/g, "")}`}
                className="group flex items-center gap-3 text-sm text-muted-foreground transition-colors duration-300 hover:text-primary md:text-base"
              >
                <span className="flex h-10 w-10 items-center justify-center rounded-full border border-border transition-colors duration-300 group-hover:border-primary">
                  <Phone size={15} />
                </span>
                {profile.phone}
              </a>
            </div>
            <div className="mt-8 flex items-center gap-4">
              <a
                data-testid="contact-social-linkedin"
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary"
              >
                <Linkedin size={17} />
              </a>
              <a
                data-testid="contact-social-github"
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary"
              >
                <Github size={17} />
              </a>
              <a
                data-testid="contact-social-instagram"
                href={profile.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="flex h-11 w-11 items-center justify-center rounded-full border border-border text-muted-foreground transition-all duration-300 hover:-translate-y-1 hover:border-primary hover:text-primary"
              >
                <Instagram size={17} />
              </a>
            </div>
          </Reveal>
        </div>

        <div className="md:col-span-7">
          <Reveal delay={0.2}>
            {status === "success" ? (
              <div
                data-testid="contact-success-message"
                className="flex h-full min-h-[320px] flex-col items-center justify-center rounded-xl border border-primary/40 bg-primary/5 p-10 text-center"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-full bg-primary/15 text-primary">
                  <Send size={20} />
                </div>
                <h3 className="mt-6 font-display text-2xl font-medium">
                  Message sent, thanks!
                </h3>
                <p className="mt-2 max-w-sm text-sm text-muted-foreground">
                  I&apos;ll get back to you as soon as possible.
                </p>
                <button
                  data-testid="contact-send-another-button"
                  onClick={() => setStatus("idle")}
                  className="mt-8 font-mono text-xs uppercase tracking-[0.2em] text-primary transition-colors duration-300 hover:text-foreground"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form
                data-testid="contact-form"
                onSubmit={handleSubmit}
                className="rounded-xl border border-border bg-card/60 p-8 backdrop-blur-xl md:p-10"
              >
                <div className="grid grid-cols-1 gap-7 sm:grid-cols-2">
                  <div>
                    <label htmlFor="name" className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                      Name *
                    </label>
                    <input
                      data-testid="contact-name-input"
                      id="name"
                      name="name"
                      type="text"
                      required
                      placeholder="Your name"
                      className={inputCls}
                    />
                  </div>
                  <div>
                    <label htmlFor="email" className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                      Email *
                    </label>
                    <input
                      data-testid="contact-email-input"
                      id="email"
                      name="email"
                      type="email"
                      required
                      placeholder="you@example.com"
                      className={inputCls}
                    />
                  </div>
                </div>
                <div className="mt-7">
                  <label htmlFor="subject" className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    Subject
                  </label>
                  <input
                    data-testid="contact-subject-input"
                    id="subject"
                    name="subject"
                    type="text"
                    placeholder="What's this about?"
                    className={inputCls}
                  />
                </div>
                <div className="mt-7">
                  <label htmlFor="message" className="font-mono text-xs uppercase tracking-[0.15em] text-muted-foreground">
                    Message *
                  </label>
                  <textarea
                    data-testid="contact-message-input"
                    id="message"
                    name="message"
                    required
                    rows={5}
                    placeholder="Tell me about your project or opportunity..."
                    className={`${inputCls} resize-none`}
                  />
                </div>

                {status === "error" && (
                  <p
                    data-testid="contact-error-message"
                    className="mt-5 text-sm text-destructive"
                  >
                    Something went wrong — please try again, or email me directly
                    at {profile.email}.
                  </p>
                )}

                <button
                  data-testid="contact-submit-button"
                  type="submit"
                  disabled={status === "loading"}
                  className="group mt-9 inline-flex items-center gap-2 rounded-full bg-primary px-8 py-3.5 font-medium text-primary-foreground transition-all duration-300 hover:scale-[1.03] active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {status === "loading" ? (
                    <>
                      Sending
                      <Loader2 size={16} className="animate-spin" />
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send
                        size={15}
                        className="transition-transform duration-300 group-hover:translate-x-0.5"
                      />
                    </>
                  )}
                </button>
              </form>
            )}
          </Reveal>
        </div>
      </div>
    </section>
  );
};
