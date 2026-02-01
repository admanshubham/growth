import { motion } from 'framer-motion'
import { useInView } from 'framer-motion'
import { useRef } from 'react'
import { 
  TrendingUp, 
  Users, 
  BarChart3, 
  Globe, 
  ArrowRight
} from 'lucide-react'

const experiences = [
  {
    company: 'CloudGen Systems',
    role: 'Digital Marketing Manager (Growth & Demand Gen)',
    period: 'May 2023 – July 2025',
    location: 'iPaaS Platform',
    achievements: [
      'Owned global digital strategy managing ~$80K–$100K/month across US, UK, EU, Middle East, Singapore',
      'Grew marketing-sourced pipeline by ~35–40% over 18 months',
      'Ran ABM motions for enterprise accounts (ACV $300K–$700K)',
      'Shortened sales cycle from ~11 to ~8 months through improved lead handoffs',
      'Generated ~$900K qualified pipeline from LinkedIn + Google Ads pilot',
    ],
    icon: Globe,
    highlight: '$900K Pipeline Generated',
  },
  {
    company: 'The Woman\'s Company',
    role: 'Digital Marketing Manager (Omnichannel Growth)',
    period: 'Jun 2022 – May 2023',
    location: 'D2C Wellness',
    achievements: [
      'Owned integrated budgets of ₹45–60L monthly across performance + brand channels',
      'Lifted CTRs by ~38% through structured experimentation frameworks',
      'Drove 26% CAC reduction in 3 months, additional 34% over next 7 months',
      'Achieved 17%+ month-on-month website sales growth',
    ],
    icon: TrendingUp,
    highlight: '60% CAC Reduction',
  },
  {
    company: 'Paragon Digital (Dentsu)',
    role: 'Senior Process Specialist – Paid Ads',
    period: 'Dec 2020 – Dec 2021',
    location: 'Global Agency',
    achievements: [
      'Directed global search/display portfolios (~$4M/month) across EMEA & North America',
      'Reduced CPC by 14–18% across multiple accounts',
      'Improved conversion rates by 10–15% through enhanced UTM governance',
      'Built Excel & Power BI dashboards consolidating 20+ markets data',
    ],
    icon: BarChart3,
    highlight: '$4M/Month Managed',
  },
  {
    company: 'Beyond Walls (K2V2)',
    role: 'Team Lead – Performance Marketing',
    period: 'Jan 2022 – Jun 2022',
    location: 'Real Estate',
    achievements: [
      'Orchestrated performance initiatives for premium real estate brands',
      'Directed 22-member cross-functional team across creative, media, analytics',
      'Established streamlined KPI frameworks and elevated creative alignment',
    ],
    icon: Users,
    highlight: '22-Person Team Lead',
  },
]

const tools = [
  'HubSpot', 'Salesforce', 'Marketo', 'GA4', 'Google Ads', 
  'Meta Ads', 'LinkedIn Ads', 'Data Studio', 'Power BI'
]

export default function Experience() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="relative py-24 md:py-32 noise-overlay" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
            Track Record
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            8+ Years Driving
            <span className="text-gradient"> Measurable Growth</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl">
            From managing $4M/month in global media spend to building ABM engines 
            for high-ACV SaaS platforms.
          </p>
        </motion.div>

        {/* Experience Cards */}
        <div className="space-y-6">
          {experiences.map((exp, index) => (
            <motion.div
              key={exp.company}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="group relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-primary/5 to-transparent rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative p-6 md:p-8 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all card-hover">
                <div className="flex flex-col md:flex-row md:items-start gap-6">
                  {/* Icon */}
                  <div className="flex-shrink-0 w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center">
                    <exp.icon className="w-6 h-6 text-primary" />
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-2 mb-4">
                      <div>
                        <h3 className="font-display font-semibold text-xl text-foreground">
                          {exp.company}
                        </h3>
                        <p className="text-muted-foreground">{exp.role}</p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-muted-foreground">{exp.period}</span>
                        <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                          {exp.highlight}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2">
                      {exp.achievements.map((achievement, i) => (
                        <li key={i} className="flex items-start gap-3 text-muted-foreground">
                          <ArrowRight className="w-4 h-4 text-primary mt-1 flex-shrink-0" />
                          <span>{achievement}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Tools Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.5 }}
          className="mt-16"
        >
          <h3 className="font-display font-medium text-lg text-foreground mb-6 text-center">
            Tools & Platforms
          </h3>
          <div className="flex flex-wrap justify-center gap-3">
            {tools.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium"
              >
                {tool}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
