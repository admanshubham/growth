import { 
  Linkedin, 
  Mail, 
  ArrowUpRight,
  MapPin
} from 'lucide-react'

const footerLinks = [
  {
    title: 'Navigation',
    links: [
      { name: 'Experience', href: '#experience' },
      { name: 'Services', href: '#services' },
      { name: 'Resources', href: '#resources' },
      { name: 'Insights', href: '#insights' },
    ],
  },
  {
    title: 'Services',
    links: [
      { name: 'B2B SaaS Growth', href: '#services' },
      { name: 'D2C Performance', href: '#services' },
      { name: 'ABM Strategy', href: '#services' },
      { name: 'Analytics & Reporting', href: '#services' },
    ],
  },
  {
    title: 'Resources',
    links: [
      { name: 'Media Buying Planner', href: '#resources' },
      { name: 'ABM Checklist', href: '#resources' },
      { name: 'Blog', href: '#insights' },
    ],
  },
]

const socialLinks = [
  { name: 'LinkedIn', icon: Linkedin, href: 'https://linkedin.com/in/admanshubham/' },
  { name: 'Email', icon: Mail, href: 'mailto:shubham.jha77@gmail.com' },
]

export default function Footer() {
  const scrollToSection = (href: string) => {
    if (href.startsWith('#')) {
      const element = document.querySelector(href)
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' })
      }
    }
  }

  return (
    <footer className="relative py-16 md:py-24 noise-overlay border-t border-border/50">
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          {/* Brand Column */}
          <div className="lg:col-span-2">
            <div className="flex items-center gap-2 mb-6">
              <span className="font-display font-bold text-2xl text-foreground">SJ</span>
              <span className="text-muted-foreground">|</span>
              <span className="font-display font-medium text-muted-foreground">
                Growth Consultancy
              </span>
            </div>
            
            <p className="text-muted-foreground mb-6 max-w-sm">
              B2B SaaS & D2C Growth Marketing. 8+ years driving pipeline, 
              reducing CAC, and scaling paid acquisition.
            </p>

            <div className="flex items-center gap-2 text-muted-foreground mb-6">
              <MapPin className="w-4 h-4" />
              <span className="text-sm">Delhi NCR, India</span>
            </div>

            <div className="flex items-center gap-4">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center text-muted-foreground hover:text-foreground hover:bg-secondary/80 transition-all"
                  aria-label={social.name}
                >
                  <social.icon className="w-5 h-5" />
                </a>
              ))}
            </div>
          </div>

          {/* Link Columns */}
          {footerLinks.map((column) => (
            <div key={column.title}>
              <h4 className="font-display font-semibold text-foreground mb-4">
                {column.title}
              </h4>
              <ul className="space-y-3">
                {column.links.map((link) => (
                  <li key={link.name}>
                    <button
                      onClick={() => scrollToSection(link.href)}
                      className="text-muted-foreground hover:text-foreground transition-colors text-sm"
                    >
                      {link.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* CTA Section */}
        <div className="p-8 md:p-12 rounded-3xl bg-gradient-to-br from-primary/10 to-transparent border border-primary/20 mb-16">
          <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
            <div>
              <h3 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-2">
                Ready to scale your growth?
              </h3>
              <p className="text-muted-foreground">
                Let's discuss how we can drive measurable results for your business.
              </p>
            </div>
            <a
              href="mailto:shubham.jha77@gmail.com"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-primary text-primary-foreground font-medium hover:bg-primary/90 transition-colors btn-shine whitespace-nowrap"
            >
              Get in Touch
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4 pt-8 border-t border-border/50">
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} Shubham Jha. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span className="text-sm text-muted-foreground">
              +91 9315006550
            </span>
            <span className="text-sm text-muted-foreground">
              shubham.jha77@gmail.com
            </span>
          </div>
        </div>
      </div>
    </footer>
  )
}
