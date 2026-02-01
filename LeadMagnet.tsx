import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { 
  Download, 
  FileText, 
  CheckCircle2, 
  Mail,
  ArrowRight,
  Sparkles,
  Target
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/components/ui/dialog'

const resources = [
  {
    id: 'media-planner',
    title: 'The Media Buying Planner',
    subtitle: 'Budget Pacing Framework',
    description: 'A structured framework for budget allocation and pacing across Meta, Google, and LinkedIn campaigns.',
    icon: FileText,
    features: [
      'Daily/weekly pacing formulas',
      'Platform-specific benchmarks',
      'ROAS target calculations',
      'Budget reallocation triggers',
    ],
    color: 'from-blue-500/20 to-cyan-500/20',
  },
  {
    id: 'abm-checklist',
    title: 'The ABM Pre-Launch Checklist',
    subtitle: '20-Point Technical Guide',
    description: 'Complete technical checklist for high-ACV ABM campaigns with HubSpot, Salesforce, and LinkedIn integration.',
    icon: Target,
    features: [
      'HubSpot/Salesforce sync verification',
      'LinkedIn Insight Tag setup',
      'Lead scoring configuration',
      'Attribution model validation',
    ],
    color: 'from-amber-500/20 to-orange-500/20',
  },
]

export default function LeadMagnet() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [email, setEmail] = useState('')
  const [selectedResource, setSelectedResource] = useState<string | null>(null)
  const [isSubmitted, setIsSubmitted] = useState(false)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email && selectedResource) {
      setIsSubmitted(true)
      setTimeout(() => {
        setIsDialogOpen(true)
      }, 500)
    }
  }

  const handleDownloadClick = (resourceId: string) => {
    setSelectedResource(resourceId)
    setIsSubmitted(false)
  }

  const selectedResourceData = resources.find(r => r.id === selectedResource)

  return (
    <section id="resources" className="relative py-24 md:py-32 noise-overlay" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="gradient-orb w-[600px] h-[600px] bg-amber-500/10 -bottom-40 -right-40" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
            Free Resources
          </span>
          <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground mb-4">
            Download the
            <span className="text-gradient"> Playbooks</span>
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Battle-tested frameworks and checklists from 8+ years managing 
            $4M+ monthly budgets and high-ACV ABM campaigns.
          </p>
        </motion.div>

        {/* Resources Grid */}
        <div className="grid md:grid-cols-2 gap-6 mb-12">
          {resources.map((resource, index) => (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={`relative p-8 rounded-3xl bg-gradient-to-br ${resource.color} border border-border/50 overflow-hidden`}
            >
              <div className="relative z-10">
                <div className="flex items-start justify-between mb-6">
                  <div className="w-14 h-14 rounded-2xl bg-background/50 flex items-center justify-center">
                    <resource.icon className="w-7 h-7 text-primary" />
                  </div>
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium flex items-center gap-1">
                    <Sparkles className="w-3 h-3" />
                    Free Download
                  </span>
                </div>

                <h3 className="font-display font-bold text-xl md:text-2xl text-foreground mb-2">
                  {resource.title}
                </h3>
                <p className="text-primary font-medium text-sm mb-4">
                  {resource.subtitle}
                </p>
                <p className="text-muted-foreground mb-6">
                  {resource.description}
                </p>

                <ul className="space-y-2 mb-8">
                  {resource.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-muted-foreground">
                      <CheckCircle2 className="w-4 h-4 text-primary flex-shrink-0" />
                      {feature}
                    </li>
                  ))}
                </ul>

                {selectedResource === resource.id && !isSubmitted ? (
                  <form onSubmit={handleSubmit} className="space-y-3">
                    <div className="flex gap-2">
                      <div className="relative flex-1">
                        <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
                        <Input
                          type="email"
                          placeholder="Enter your email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="pl-10 bg-background/50 border-border/50"
                          required
                        />
                      </div>
                      <Button type="submit" className="bg-primary text-primary-foreground hover:bg-primary/90">
                        Get It
                        <ArrowRight className="ml-2 w-4 h-4" />
                      </Button>
                    </div>
                    <button
                      type="button"
                      onClick={() => setSelectedResource(null)}
                      className="text-sm text-muted-foreground hover:text-foreground"
                    >
                      Cancel
                    </button>
                  </form>
                ) : selectedResource === resource.id && isSubmitted ? (
                  <div className="flex items-center gap-2 text-primary">
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center"
                    >
                      <CheckCircle2 className="w-3 h-3" />
                    </motion.div>
                    <span className="font-medium">Preparing your download...</span>
                  </div>
                ) : (
                  <Button
                    onClick={() => handleDownloadClick(resource.id)}
                    variant="outline"
                    className="w-full border-border hover:bg-background/50"
                  >
                    <Download className="mr-2 w-4 h-4" />
                    Download Now
                  </Button>
                )}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Badge */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="text-center"
        >
          <p className="text-sm text-muted-foreground">
            Join 500+ marketers who've downloaded these resources. 
            No spam. Unsubscribe anytime.
          </p>
        </motion.div>
      </div>

      {/* Success Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-card border-border max-w-md">
          <DialogHeader>
            <DialogTitle className="font-display text-2xl text-center">
              <span className="text-gradient">You're In!</span>
            </DialogTitle>
            <DialogDescription className="text-center text-muted-foreground">
              Check your inbox for {selectedResourceData?.title}
            </DialogDescription>
          </DialogHeader>
          <div className="text-center py-6">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center mx-auto mb-4"
            >
              <CheckCircle2 className="w-10 h-10 text-primary" />
            </motion.div>
            <p className="text-muted-foreground mb-6">
              The resource has been sent to <strong className="text-foreground">{email}</strong>.
              <br />
              While you wait, explore the blog for more insights.
            </p>
            <Button
              onClick={() => {
                setIsDialogOpen(false)
                setEmail('')
                setSelectedResource(null)
                setIsSubmitted(false)
                document.querySelector('#insights')?.scrollIntoView({ behavior: 'smooth' })
              }}
              className="bg-primary text-primary-foreground hover:bg-primary/90"
            >
              Read the Blog
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </section>
  )
}
