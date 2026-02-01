/**
 * SEO Metadata for Blog Posts
 * @type {Array<{slug: string, focusKeyword: string, metaDescription: string, title: string}>}
 */
export const blogMetadata = [
  {
    slug: 'utm-governance-attribution-b2b-saas',
    focusKeyword: 'UTM governance B2B SaaS',
    metaDescription: 'Learn how proper UTM governance and multi-touch attribution modeling can transform your B2B SaaS marketing ROI. A technical deep-dive from 8+ years of experience managing $4M+ monthly media budgets.',
    title: 'UTM Governance & Attribution Modeling: The Foundation of B2B SaaS Growth'
  },
  {
    slug: 'abm-sales-cycle-shortening',
    focusKeyword: 'shorten B2B sales cycle ABM',
    metaDescription: 'Learn proven ABM strategies to shorten enterprise sales cycles. Real results: 11 months to 8 months through orchestrated account-based marketing plays for high-ACV SaaS.',
    title: 'How to Shorten B2B Sales Cycles with Targeted ABM Plays'
  },
  {
    slug: 'd2c-cac-reduction-framework',
    focusKeyword: 'D2C CAC reduction',
    metaDescription: 'Systematic framework for reducing D2C customer acquisition costs by 60%. Proven strategies from managing ₹45-60L monthly omnichannel budgets across Meta, Google, and Quick Commerce.',
    title: 'The D2C CAC Reduction Framework: From ₹45L to Profitability'
  },
  {
    slug: 'linkedin-google-demand-gen-pipeline',
    focusKeyword: 'LinkedIn Google Ads demand generation',
    metaDescription: 'Complete playbook for LinkedIn + Google Ads demand generation. How we generated $900K pipeline in 4 months: 1,200 leads → 220 MQLs → 70 SQLs → 18 demos.',
    title: 'LinkedIn + Google Ads: The $900K Pipeline Playbook'
  },
  {
    slug: 'ipaaS-marketing-positioning-strategy',
    focusKeyword: 'iPaaS marketing strategy',
    metaDescription: 'Marketing strategies for iPaaS and integration platforms. How to position technical products for both IT buyers and business decision-makers in high-ACV sales cycles.',
    title: 'iPaaS Marketing: Positioning Technical Products for Growth'
  },
  {
    slug: 'creative-testing-framework-meta-ads',
    focusKeyword: 'Meta ads creative testing framework',
    metaDescription: 'Structured creative testing framework for Meta Ads that delivered 38% CTR improvement. Systematic approach to ad creative optimization for D2C and B2B campaigns.',
    title: 'The Creative Testing Framework That Lifted CTRs by 38%'
  },
  {
    slug: 'event-marketing-pipeline-gitex-kubecon',
    focusKeyword: 'event marketing ROI B2B',
    metaDescription: 'Maximize event marketing ROI with targeted pre-event outreach and post-event nurture. Strategies from GITEX, KubeCon, and AWS re:Invent that drove six-figure pipeline.',
    title: 'Event Marketing ROI: From Booth to Pipeline at GITEX & KubeCon'
  }
]

/**
 * Site-wide SEO Configuration
 */
export const siteMetadata = {
  title: 'Shubham Jha | Growth & Performance Marketing Consultant',
  description: 'B2B SaaS & D2C Growth Marketing Consultant. 8+ years driving pipeline, reducing CAC, and scaling paid acquisition for high-ACV platforms.',
  author: 'Shubham Jha',
  siteUrl: 'https://shubhamjha.marketing',
  twitterHandle: '@admanshubham',
  linkedinUrl: 'https://linkedin.com/in/admanshubham/',
  keywords: [
    'B2B SaaS marketing',
    'growth marketing consultant',
    'demand generation',
    'ABM strategy',
    'performance marketing',
    'D2C marketing',
    'LinkedIn ads',
    'Google ads',
    'Meta ads',
    'marketing attribution',
    'CAC reduction',
    'pipeline generation'
  ]
}

/**
 * Generate structured data for blog posts
 * @param {typeof blogMetadata[0]} post 
 * @returns {Object}
 */
export function generateBlogPostSchema(post) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    description: post.metaDescription,
    author: {
      '@type': 'Person',
      name: siteMetadata.author,
      url: siteMetadata.linkedinUrl
    },
    publisher: {
      '@type': 'Organization',
      name: 'Shubham Jha Growth Consultancy',
      logo: {
        '@type': 'ImageObject',
        url: `${siteMetadata.siteUrl}/logo.png`
      }
    },
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': `${siteMetadata.siteUrl}/blog/${post.slug}`
    }
  }
}

/**
 * Generate structured data for the organization
 * @returns {Object}
 */
export function generateOrganizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: siteMetadata.title,
    description: siteMetadata.description,
    url: siteMetadata.siteUrl,
    sameAs: [
      siteMetadata.linkedinUrl
    ],
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Delhi NCR',
      addressCountry: 'IN'
    },
    contactPoint: {
      '@type': 'ContactPoint',
      telephone: '+91-9315006550',
      contactType: 'sales',
      email: 'shubham.jha77@gmail.com'
    }
  }
}

export default { blogMetadata, siteMetadata, generateBlogPostSchema, generateOrganizationSchema }
