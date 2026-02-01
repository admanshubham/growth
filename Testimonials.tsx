import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { Quote, Star } from 'lucide-react'

const testimonials = [
  {
    quote: "Shubham's ABM framework transformed our demand gen. We saw a 40% increase in qualified pipeline within the first quarter of implementation.",
    author: "VP of Marketing",
    company: "Enterprise SaaS Platform",
    metric: "40% Pipeline Growth",
  },
  {
    quote: "The structured approach to budget pacing and creative testing reduced our CAC by 60% while scaling revenue. Exceptional strategic thinking.",
    author: "Founder & CEO",
    company: "D2C Wellness Brand",
    metric: "60% CAC Reduction",
  },
  {
    quote: "His UTM governance and attribution modeling completely changed how we measure marketing ROI. Now we know exactly what's working.",
    author: "Head of Growth",
    company: "B2B iPaaS Company",
    metric: "Clear Attribution",
  },
]

const clientLogos = [
  'CloudGen Systems',
  'The Woman\'s Company',
  'Beyond Walls',
  'Paragon Digital',
  'Mahindra Lifespaces',
  'DLF',
]

export default function Testimonials() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section className="relative py-24 md:py-32 noise-overlay" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
            Client Results
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Outcomes That
            <span className="text-gradient"> Speak for Themselves</span>
          </h2>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {testimonials.map((testimonial, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="relative p-8 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all card-hover"
            >
              <Quote className="w-10 h-10 text-primary/20 mb-4" />
              
              <p className="text-foreground mb-6 leading-relaxed">
                "{testimonial.quote}"
              </p>

              <div className="flex items-center gap-1 mb-4">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-primary text-primary" />
                ))}
              </div>

              <div className="flex items-center justify-between">
                <div>
                  <p className="font-medium text-foreground">{testimonial.author}</p>
                  <p className="text-sm text-muted-foreground">{testimonial.company}</p>
                </div>
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {testimonial.metric}
                </span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground mb-6">
            Trusted by teams at
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-4">
            {clientLogos.map((logo, index) => (
              <motion.span
                key={logo}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ duration: 0.4, delay: 0.5 + index * 0.05 }}
                className="text-muted-foreground font-medium hover:text-foreground transition-colors cursor-default"
              >
                {logo}
              </motion.span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
