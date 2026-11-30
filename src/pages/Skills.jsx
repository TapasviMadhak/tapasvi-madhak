import { motion } from 'framer-motion';
import { ExternalLink } from 'lucide-react';
import { certifications, skillCategories } from '../data/portfolioData';
const fade = { hidden: { opacity: 0, y: 14 }, show: { opacity: 1, y: 0 } };
export default function Skills() {
  return (
    <section className="py-10 sm:py-16">
      <motion.div initial="hidden" animate="show" variants={fade} transition={{ duration: 0.4 }}>
        <p className="mb-4 font-mono text-xs tracking-wide text-[#22c55e]/60">$ cat skills.json</p>
        <h1 className="mb-8 text-2xl font-bold text-ink-white sm:mb-10 sm:text-3xl">Skills &amp; Certifications</h1>
        <div className="grid gap-10 md:grid-cols-2 md:gap-12">
          <div className="space-y-7">
            {Object.entries(skillCategories).map(([category, items], i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: i * 0.07 }}
              >
                <p className="mb-3 font-mono text-xs uppercase tracking-widest text-gr">{category}</p>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="skill-tag">{item}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>

          <div>
            <p className="mb-4 font-mono text-xs uppercase tracking-widest text-gr">Certifications</p>
            <div className="space-y-2">
              {certifications.map((cert, i) => {
                const isFeatured = Boolean(cert.featured || !cert.link);
                const inner = (
                  <>
                    <div className="flex min-w-0 flex-col gap-0.5">
                      <span className="text-sm leading-snug text-ink-text">{cert.name}</span>
                      {cert.issuer && <span className="font-mono text-[10px] text-ink-muted">{cert.issuer}</span>}
                    </div>
                    <div className="flex shrink-0 items-center gap-2">
                      {(cert.certNo || cert.badge) && (
                        <span className="rounded border border-gr/20 px-1.5 py-0.5 font-mono text-[10px] text-gr/70">
                          {cert.certNo ? `#${cert.certNo}` : cert.badge}
                        </span>
                      )}
                      {cert.link && (
                        <ExternalLink
                          size={14}
                          className={`shrink-0 transition-colors ${
                            isFeatured ? 'text-gr/70 group-hover:text-gr' : 'text-ink-muted group-hover:text-gr'
                          }`}
                        />
                      )}
                    </div>
                  </>
                );

                return cert.link ? (
                  <motion.a
                    key={cert.name}
                    href={cert.link}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.04 }}
                    className={`group flex items-center justify-between gap-3 rounded-md border bg-ink-surface px-4 py-3 transition-colors duration-150 hover:bg-ink-hover ${
                      isFeatured
                        ? 'border-gr/25 hover:border-gr/45'
                        : 'border-ink-border hover:border-[#22c55e]/30'
                    }`}
                  >
                    {inner}
                  </motion.a>
                ) : (
                  <motion.div
                    key={cert.name}
                    initial={{ opacity: 0, x: -6 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.25, delay: i * 0.04 }}
                    className="flex flex-wrap items-center justify-between gap-3 rounded-md border border-gr/25 bg-ink-surface px-4 py-3"
                  >
                    {inner}
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
