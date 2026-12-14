import { motion } from 'framer-motion'
import { Trophy, Palette } from 'lucide-react'

const experiences = [
  {
    Icon: Trophy,
    period: 'April 2025 – Aug 2026',
    title: 'Global Finalist (Top 20) — HackIndia Hackathon',
    subtitle: "India's Biggest AI & Web3 Hackathon · Top 20 of 29,000+ (0.07%)",
    highlights: [
      'Ranked in the Top 20 of 29,000+ participants (0.07%) nationwide in India’s biggest AI and Web3 hackathon; presented to CEOs of SingularityNET and Mindcracker.',
      'Built Summary.AI — an Agentic document conversation application powered by FastAPI + React with JWT Authentication and MongoDB Database.',
      'Implemented Think, Search, and Explore features powered by FAISS vector search, MMR, and multi-query retrieval, with Tavily and BeautifulSoup for web search/scraping and Mistral and Google Gemini LLMs.',
      'Benchmarked RAG with DeepEval & LangSmith (relevancy, faithfulness, toxicity, PII); tuned chunking and prompts to lift Contextual Relevancy ~35% → ~65% with 100% Faithfulness.',
    ],
    accent: 'text-cyan-wire',
    border: 'border-l-cyan-wire',
  },
  {
    Icon: Palette,
    period: 'Hackathon',
    title: '3rd Rank — Rebranding Wars Hackathon',
    subtitle: '6-Hour Hackathon · Rapid Ideation & Visual Identity Redesign',
    highlights: [
      "Rebranded Zepto's visual identity using Figma in 6 hours, securing 3rd rank overall.",
      'Rebuilt the logo mark, color palette, typography hierarchy, and app interface grounded in rapid market research.',
      'Delivered a comprehensive brand pitch to an executive panel of judges.',
    ],
    accent: 'text-gold',
    border: 'border-l-gold',
  },
]
const containerVariants = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
}

const itemVariants = {
  hidden: { x: -24, opacity: 0 },
  visible: { x: 0, opacity: 1, transition: { duration: 0.55 } },
}

export default function Experience() {
  return (
    <section id="experience" className="section">
      <p className="section-label">Experience</p>
      <h2 className="section-title">Where I've competed & shipped</h2>
      <p className="section-subtitle">
        From global AI hackathon finals to rapid-fire design sprints — building under
        pressure and presenting to industry judges.
      </p>

      <div className="relative pl-8 md:pl-10">
        <div className="timeline-line" aria-hidden="true" />

        <motion.div
          className="space-y-10"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
        >
          {experiences.map((exp) => (
            <motion.article
              key={exp.title}
              className={`card border-l-2 ${exp.border} relative`}
              variants={itemVariants}
            >
              <div className="absolute -left-[2.15rem] md:-left-[2.65rem] top-8 timeline-dot" />

              <div className="flex flex-wrap items-start justify-between gap-3 mb-4">
                <exp.Icon size={22} className={exp.accent} />
                <span className="font-mono text-xs text-chalk-muted tracking-wide">
                  {exp.period}
                </span>
              </div>

              <h3 className="font-display text-2xl text-chalk">{exp.title}</h3>
              <p className="font-mono text-xs text-gold mt-1 tracking-wide uppercase">
                {exp.subtitle}
              </p>

              <ul className="mt-5 space-y-3">
                {exp.highlights.map((point) => (
                  <li
                    key={point.slice(0, 40)}
                    className="text-chalk-muted text-sm leading-relaxed pl-4 relative before:content-[''] before:absolute before:left-0 before:top-[0.6em] before:w-1.5 before:h-px before:bg-gridline"
                  >
                    {point}
                  </li>
                ))}
              </ul>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
