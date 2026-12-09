import { motion } from "motion/react";
import { Award, ArrowUpRight } from "lucide-react";
import { SectionHeading } from "./SectionHeading";

type Cert = {
  title: string;
  org: string;
  year?: string;
  url?: string;
};

const certs: Cert[] = [
  {
    title: "AWS Certified Generative AI – Professional",
    org: "Amazon Web Services",
  },
  {
    title: "AWS Certified Data Engineer – Associate",
    org: "Amazon Web Services",
  },
  {
    title: "AWS Certified Developer – Associate",
    org: "Amazon Web Services",
    year: "2026-2029",
    url: "https://www.credly.com/badges/cb9ef657-0454-4e4f-ab47-857cccec8462/public_url",
  },
  { title: "A2Z Machine Learning", org: "Udemy", year: "2025" },
  { title: "Introduction to MCP", org: "Anthropic", year: "2025" },
  { title: "A2Z Android Development", org: "Udemy", year: "2024" },
];

export function Certifications() {
  return (
    <section id="certifications" className="relative px-6 py-28">
      <div className="mx-auto max-w-6xl">
        <SectionHeading
          index="06"
          eyebrow="Credentials"
          title="Certifications &"
          emphasis="learning."
          subtitle="Verified cloud architecture credentials and specialized engineering tracks."
        />
        <div className="grid gap-4 md:grid-cols-2">
          {certs.map((c, i) => {
            const cardContent = (
              <>
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#f3f1ec] text-[#141413] transition-colors group-hover:bg-[#141413] group-hover:text-[#faf9f5]">
                  <Award className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate font-display text-base font-bold text-[#141413]">
                    {c.title}
                  </div>
                  <div className="mt-1 flex items-center gap-2 font-mono text-xs text-[#57554e]">
                    <span>{c.org}</span>
                    {c.year && (
                      <>
                        <span>·</span>
                        <span>{c.year}</span>
                      </>
                    )}
                  </div>
                </div>
                {c.url && (
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-[#57554e] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#e85d2f]" />
                )}
              </>
            );

            if (c.url) {
              return (
                <motion.a
                  key={c.title}
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: i * 0.06 }}
                  whileHover={{ y: -3 }}
                  data-cursor-hover
                  className="editorial-card group flex items-center gap-4 rounded-2xl p-5 transition-all hover:border-[#141413]/25"
                >
                  {cardContent}
                </motion.a>
              );
            }

            return (
              <motion.div
                key={c.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: i * 0.06 }}
                whileHover={{ y: -3 }}
                data-cursor-hover
                className="editorial-card group flex items-center gap-4 rounded-2xl p-5 transition-all hover:border-[#141413]/25"
              >
                {cardContent}
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
