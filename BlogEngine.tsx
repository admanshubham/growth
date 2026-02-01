import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { 
  ArrowRight, 
  Clock, 
  Calendar,
  Tag
} from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog'
import { blogPosts, type BlogPost } from '@/data/blogData'

export default function BlogEngine() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const [selectedPost, setSelectedPost] = useState<BlogPost | null>(null)
  const [isDialogOpen, setIsDialogOpen] = useState(false)

  const featuredPost = blogPosts[0]
  const otherPosts = blogPosts.slice(1)

  const openPost = (post: BlogPost) => {
    setSelectedPost(post)
    setIsDialogOpen(true)
  }

  return (
    <section id="insights" className="relative py-24 md:py-32 noise-overlay" ref={ref}>
      {/* Background */}
      <div className="absolute inset-0 grid-pattern opacity-50" />
      <div className="gradient-orb w-[500px] h-[500px] bg-amber-500/5 top-0 right-0" />
      
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between gap-4 mb-12"
        >
          <div>
            <span className="text-primary font-medium text-sm tracking-wider uppercase mb-4 block">
              Insights
            </span>
            <h2 className="font-display font-bold text-3xl md:text-4xl lg:text-5xl text-foreground">
              Latest from the
              <span className="text-gradient"> Blog</span>
            </h2>
          </div>
          <p className="text-muted-foreground max-w-md">
            Data-driven perspectives on B2B SaaS growth, performance marketing, 
            and building predictable revenue engines.
          </p>
        </motion.div>

        {/* Featured Post */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="mb-12"
        >
          <div 
            onClick={() => openPost(featuredPost)}
            className="group relative grid md:grid-cols-2 gap-8 p-8 rounded-3xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all cursor-pointer card-hover overflow-hidden"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-amber-500/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-4">
                <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                  {featuredPost.category}
                </span>
                <span className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {featuredPost.readTime}
                </span>
              </div>
              
              <h3 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-4 group-hover:text-primary transition-colors">
                {featuredPost.title}
              </h3>
              
              <p className="text-muted-foreground mb-6 line-clamp-3">
                {featuredPost.excerpt}
              </p>

              <div className="flex items-center gap-4">
                <span className="text-sm text-muted-foreground">{featuredPost.date}</span>
                <span className="flex items-center gap-1 text-primary font-medium group-hover:gap-2 transition-all">
                  Read Article
                  <ArrowRight className="w-4 h-4" />
                </span>
              </div>
            </div>

            <div className="relative z-10 flex items-center">
              <div className="w-full p-6 rounded-2xl bg-background/50 border border-border/30">
                <div className="flex items-center gap-2 mb-4">
                  <Tag className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Key Topics</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {featuredPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Other Posts Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {otherPosts.map((post, index) => (
            <motion.div
              key={post.slug}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.2 + index * 0.1 }}
              onClick={() => openPost(post)}
              className="group p-6 rounded-2xl bg-card/50 border border-border/50 hover:border-primary/30 transition-all cursor-pointer card-hover"
            >
              <div className="flex items-center gap-3 mb-4">
                <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
                  {post.category}
                </span>
                <span className="flex items-center gap-1 text-xs text-muted-foreground">
                  <Clock className="w-3 h-3" />
                  {post.readTime}
                </span>
              </div>

              <h3 className="font-display font-semibold text-lg text-foreground mb-3 group-hover:text-primary transition-colors line-clamp-2">
                {post.title}
              </h3>

              <p className="text-sm text-muted-foreground mb-4 line-clamp-2">
                {post.excerpt}
              </p>

              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">{post.date}</span>
                <ArrowRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-1 transition-all" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Blog Post Dialog */}
      <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
        <DialogContent className="bg-card border-border max-w-4xl max-h-[90vh] overflow-y-auto">
          {selectedPost && (
            <>
              <DialogHeader>
                <div className="flex items-center gap-3 mb-4">
                  <span className="px-3 py-1 rounded-full bg-primary/10 text-primary text-sm font-medium">
                    {selectedPost.category}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Calendar className="w-4 h-4" />
                    {selectedPost.date}
                  </span>
                  <span className="flex items-center gap-1 text-sm text-muted-foreground">
                    <Clock className="w-4 h-4" />
                    {selectedPost.readTime}
                  </span>
                </div>
                <DialogTitle className="font-display text-2xl md:text-3xl text-foreground text-left">
                  {selectedPost.title}
                </DialogTitle>
              </DialogHeader>
              
              <div className="mt-6 prose prose-invert max-w-none">
                <div 
                  className="text-muted-foreground leading-relaxed space-y-4"
                  dangerouslySetInnerHTML={{ __html: selectedPost.content.replace(/\n\n/g, '</p><p>').replace(/\n/g, '<br/>') }}
                />
              </div>

              <div className="mt-8 pt-6 border-t border-border">
                <div className="flex items-center gap-2 mb-3">
                  <Tag className="w-4 h-4 text-primary" />
                  <span className="text-sm font-medium text-foreground">Tags</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {selectedPost.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-sm"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-primary/5 border border-primary/20">
                <p className="text-sm text-muted-foreground mb-3">
                  Want to implement these strategies in your business?
                </p>
                <Button 
                  onClick={() => {
                    setIsDialogOpen(false)
                    document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  Explore Services
                  <ArrowRight className="ml-2 w-4 h-4" />
                </Button>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </section>
  )
}
