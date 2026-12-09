import { motion } from "motion/react";
import { useState } from "react";
import { Send, Github, Linkedin, Mail, CheckCircle2, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";
import { StickerBadge } from "./StickerBadge";

function FloatingInput({
  label,
  type = "text",
  textarea,
  value,
  onChange,
}: {
  label: string;
  type?: string;
  textarea?: boolean;
  value: string;
  onChange: (v: string) => void;
}) {
  const [focus, setFocus] = useState(false);
  const active = focus || value.length > 0;

  const cls =
    "peer w-full bg-transparent text-[#141413] outline-none transition-all border-0 focus:ring-0";
  return (
    <div className="editorial-card relative rounded-2xl px-4 pt-6 pb-2.5 transition-all focus-within:border-[#141413]/40">
      <label
        className={`pointer-events-none absolute left-4 transition-all ${
          active
            ? "top-2 text-xs font-semibold text-[#d95d39]"
            : "top-4 text-sm text-[#57554e]"
        }`}
      >
        {label}
      </label>
      {textarea ? (
        <textarea
          rows={4}
          value={value}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onChange={(e) => onChange(e.target.value)}
          className={cls + " resize-none"}
        />
      ) : (
        <input
          type={type}
          value={value}
          onFocus={() => setFocus(true)}
          onBlur={() => setFocus(false)}
          onChange={(e) => onChange(e.target.value)}
          className={cls}
        />
      )}
    </div>
  );
}

export function Contact() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name || "Visitor"}`);
    const body = encodeURIComponent(`${message}\n\nFrom: ${name} (${email})`);
    window.open(`mailto:sahdevalish0@gmail.com?subject=${subject}&body=${body}`, "_blank");
    setSent(true);
    setTimeout(() => setSent(false), 4000);
  };

  return (
    <section id="contact" className="relative px-6 py-28">
      <div className="studio-column">
        <SectionHeading
          index="07"
          eyebrow="Get in touch"
          title="Let's build something"
          emphasis="memorable."
          subtitle="Open to impactful engineering roles, collaborations, and ambitious side projects."
        />

        <div className="grid gap-8 md:grid-cols-5">
          <motion.form
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            onSubmit={handleSubmit}
            className="space-y-4 md:col-span-3"
          >
            <FloatingInput label="Your Name" value={name} onChange={setName} />
            <FloatingInput label="Email" type="email" value={email} onChange={setEmail} />
            <FloatingInput label="Message" textarea value={message} onChange={setMessage} />
            <motion.button
              whileHover={{ y: -2 }}
              whileTap={{ y: 1 }}
              data-cursor-hover
              type="submit"
              className="group inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-[#141413] px-6 py-4 text-sm font-semibold text-[#faf8f5] shadow-lg shadow-[#141413]/15 transition-colors hover:bg-[#d95d39]"
            >
              {sent ? (
                <>
                  <CheckCircle2 className="h-4 w-4" />
                  <span>Draft Opened in Mail App</span>
                </>
              ) : (
                <>
                  <span>Send Message</span>
                  <Send className="h-4 w-4 transition-transform group-hover:translate-x-1 group-hover:-translate-y-0.5" />
                </>
              )}
            </motion.button>
          </motion.form>

          <motion.div
            initial={{ opacity: 0, y: 26 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="flex flex-col justify-between space-y-3.5 md:col-span-2"
          >
            <div className="space-y-3">
              {[
                {
                  Icon: Mail,
                  label: "Email",
                  value: "sahdevalish0@gmail.com",
                  href: "mailto:sahdevalish0@gmail.com",
                },
                {
                  Icon: Github,
                  label: "GitHub",
                  value: "@Alishron",
                  href: "https://github.com/Alishron",
                },
                {
                  Icon: Linkedin,
                  label: "LinkedIn",
                  value: "Alish Sahdev",
                  href: "https://www.linkedin.com/in/alishsahdev/",
                },
              ].map(({ Icon, label, value, href }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel={href.startsWith("http") ? "noopener noreferrer" : undefined}
                  data-cursor-hover
                  className="editorial-card group flex items-center gap-4 rounded-2xl p-4 transition-all hover:border-[#141413]/25"
                >
                  <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#f3f1ec] text-[#141413] transition-colors group-hover:bg-[#141413] group-hover:text-[#faf8f5]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="font-mono text-[11px] text-[#57554e]">{label}</div>
                    <div className="truncate text-sm font-semibold text-[#141413]">
                      {value}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#57554e] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              ))}
            </div>

            <div className="rounded-2xl border border-dashed border-[#141413]/15 bg-[#f3f1ec]/60 p-5">
              <p className="font-hand text-xl text-[#141413]">
                “Always happy to chat about AI engineering, startups, or good coffee.”
              </p>
              <div className="mt-3">
                <StickerBadge
                  emote="✌️"
                  label="Say Hi (Click for emotes!)"
                  rotate={-1.5}
                  tone="warm"
                  interactive
                />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
