import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { 
  Rocket, 
  ShoppingCart, 
  Target, 
  BarChart3, 
  Users, 
  Zap,
  Check,
  ArrowRight
} from 'lucide-react'
import { Button } from '@/components/ui/button'

const services = [
  {
    id: 'b2b-saas',
    title: 'B2B SaaS Growth',
    subtitle: 'Demand Gen & ABM',
    description: 'Full-funnel demand generation for high-ACV SaaS platforms. From pipeline creation to SQL conversion.',
    icon: Rocket,
    color: 'from-amber-500/20 to-yellow-500/20',
    features: [
      'LinkedIn & Google Ads demand generation',
      'ABM orchestration for enterprise accounts',
      'Lead scoring & qualification frameworks',
      'Sales enablement & collateral',
      'Attribution modeling & ROI reporting',
      'UTM governance & tracking architecture',
    ],
    metrics: [
      { value: '35%', label: 'Avg. Pipeline Growth' },
      { value: '3mo', label: 'Sales Cycle Reduction' },
    ],
  },
  {
    id: 'd2c-growth',
    title: 'D2C Performance',
    subtitle: 'Omnichannel Scaling',
    description: 'Performance marketing that drives revenue while systematically reducing customer acquisition costs.',
    icon: ShoppingCart,
    color: 'from-emerald-500/20 to-green-500/20',
    features: [
      'Meta & Google Ads optimization',
      'E-commerce & Quick Commerce strategy',
      'Creative testing frameworks',
      'Retention & lifecycle marketing',
      'CAC reduction initiatives',
      'Funnel optimization & CRO',
    ],
    metrics: [
      { value: '60%', label: 'CAC Reduction' },
      { value: '38%', label: 'CTR Improvement' },
    ],
  },
]

const additionalServices = [
  {
    title: 'Go-to-Market Strategy',
    description: 'Launch planning, positioning, and channel strategy for new products and markets.',
    icon: Target,
  },
  {
    title: 'Analytics & Reporting',
    description: 'Custom dashboards, attribution models, and performance visibility frameworks.',
    icon: BarChart3,
  },
  {
    title: 'Team Enablement',
    description: 'Training, SOPs, and process documentation for marketing teams.',
    icon: Users,
  },
  {
    title: 'Growth Audits',
    description: 'Comprehensive analysis of current performance with actionable recommendations.',
    icon: Zap,
  },
]

export default function Services() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [activeService, setActiveService] = useState('b2b-saas')

  const scrollToSection = (href: string) => {
    const element = document.querySelector(href)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' })
    }
  }

  return (
    <section id="services" className="relative py-24 md:py-32 noise-overlay" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="gradient-orb w-[500px] h-[500px] bg-amber-500/5 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
            Services
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Specialized in
            <span className="text-gradient"> Two Growth Engines</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Deep expertise in B2B SaaS demand generation and D2C performance marketing. 
            Each with distinct playbooks, metrics, and success frameworks.
          </p>
        </motion.div>

        {/* Service Tabs */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="flex justify-center gap-4 mb-12"
        >
          {services.map((service) => (
            <button
              key={service.id}
              onClick={() => setActiveService(service.id)}
              className={`px-6 py-3 rounded-full font-medium transition-all ${
                activeService === service.id
                  ? 'bg-primary text-primary-foreground'
                  : 'bg-secondary text-secondary-foreground hover:bg-secondary/80'
              }`}
            >
              {service.title}
            </button>
          ))}
        </motion.div>

        {/* Active Service Card */}
        {services.map((service) => (
          service.id === activeService && (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="mb-20"
            >
              <div className={`relative p-8 md:p-12 rounded-3xl bg-gradient-to-br ${service.color} border border-border/50`}>
                <div className="grid md:grid-cols-2 gap-8 md:gap-12">
                  {/* Left Column */}
                  <div>
                    <div className="flex items-center gap-4 mb-6">
                      <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center">
                        <service.icon className="w-7 h-7 text-primary" />
                      </div>
                      <div>
                        <h3 className="font-display font-bold text-2xl md:text-3xl text-foreground">
                          {service.title}
                        </h3>
                        <p className="text-primary font-medium">{service.subtitle}</p>
                      </div>
                    </div>
                    
                    <p className="text-muted-foreground text-lg mb-8">
                      {service.description}
                    </p>

                    <div className="grid grid-cols-2 gap-4 mb-8">
                      {service.metrics.map((metric) => (
                        <div key={metric.label} className="p-4 rounded-xl bg-background/50">
                          <div className="font-display font-bold text-2xl text-foreground">
                            {metric.value}
                          </div>
                          <div className="text-sm text-muted-foreground">{metric.label}</div>
                        </div>
                      ))}
                    </div>

                    <Button
                      onClick={() => scrollToSection('#resources')}
                      className="bg-primary text-primary-foreground hover:bg-primary/90"
                    >
                      Get the Playbook
                      <ArrowRight className="ml-2 w-4 h-4" />
                    </Button>
                  </div>

                  {/* Right Column - Features */}
                  <div>
                    <h4 className="font-display font-semibold text-lg text-foreground mb-6">
                      What's Included
                    </h4>
                    <ul className="space-y-4">
                      {service.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center flex-shrink-0 mt-0.5">
                            <Check className="w-3 h-3 text-primary" />
                          </div>
                          <span className="text-muted-foreground">{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </motion.div>
          )
        ))}

        {/* Additional Services */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="font-display font-semibold text-xl text-foreground mb-8 text-center">
            Additional Capabilities
          </h3>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {additionalServices.map((service, index) => (
              <motion.div
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.4, delay: 0.4 + index * 0.1 }}
                className="p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all card-hover"
              >
                <service.icon className="w-8 h-8 text-primary mb-4" />
                <h4 className="font-display font-semibold text-foreground mb-2">
                  {service.title}
                </h4>
                <p className="text-sm text-muted-foreground">
                  {service.description}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
