# The ABM Pre-Launch Checklist
## 20-Point Technical Guide for High-ACV Campaigns

---

### Overview

This checklist ensures technical readiness for account-based marketing campaigns targeting enterprise accounts (ACV $300K+). Based on experience orchestrating ABM plays for iPaaS platforms across US, UK, EU, Middle East, and Singapore markets.

---

## Phase 1: CRM & Marketing Automation Setup (Days 1-3)

### HubSpot Configuration

| # | Checklist Item | Status | Owner |
|---|----------------|--------|-------|
| 1 | **Contact Property Mapping**: Ensure Account Name, Industry, Employee Count, and Annual Revenue fields are populated and synced | ☐ | Ops |
| 2 | **Lifecycle Stage Definitions**: Confirm MQL, SQL, Opportunity, Customer stages are clearly defined with entry/exit criteria | ☐ | Marketing |
| 3 | **Lead Scoring Model**: Verify demographic (company size, industry) and behavioral (content engagement, web visits) scoring is active | ☐ | Marketing |
| 4 | **List Segmentation**: Create active lists for target accounts, decision-makers, and influencers with dynamic updates | ☐ | Marketing |
| 5 | **Email Domain Authentication**: Confirm SPF, DKIM, DMARC records are properly configured for deliverability | ☐ | IT/Ops |
| 6 | **Workflow Automation**: Set up lead routing workflows based on account tier and territory assignment | ☐ | Marketing |

### Salesforce Integration

| # | Checklist Item | Status | Owner |
|---|----------------|--------|-------|
| 7 | **Account Hierarchy**: Verify parent-child account relationships are correctly mapped for enterprise structures | ☐ | Sales Ops |
| 8 | **Opportunity Stage Mapping**: Confirm opportunity stages align with HubSpot lifecycle stages for accurate attribution | ☐ | Sales Ops |
| 9 | **Campaign Influence**: Enable Campaign Influence settings to track multi-touch attribution across sales stages | ☐ | Marketing |
| 10 | **Field-Level Security**: Ensure marketing automation user has appropriate permissions for data sync | ☐ | IT/Admin |

---

## Phase 2: Tracking & Analytics (Days 4-5)

### LinkedIn Insight Tag

| # | Checklist Item | Status | Owner |
|---|----------------|--------|-------|
| 11 | **Insight Tag Installation**: Verify tag is firing on all key pages (homepage, product, pricing, demo request) | ☐ | Dev |
| 12 | **Conversion Tracking**: Set up conversion events for demo requests, content downloads, and contact form submissions | ☐ | Marketing |
| 13 | **Website Demographics**: Enable Website Demographics to capture firmographic data from LinkedIn visitors | ☐ | Marketing |
| 14 | **Matched Audiences**: Upload target account list for Website Retargeting and Contact Targeting | ☐ | Marketing |

### Google Analytics 4

| # | Checklist Item | Status | Owner |
|---|----------------|--------|-------|
| 15 | **Custom Events**: Configure events for account-level engagement (time on site, pages per session, scroll depth) | ☐ | Analytics |
| 16 | **Audience Definitions**: Create GA4 audiences for high-intent account behavior patterns | ☐ | Analytics |
| 17 | **UTM Parameter Governance**: Implement standardized UTM taxonomy across all campaign links | ☐ | Marketing |

---

## Phase 3: Campaign Infrastructure (Days 6-7)

### Account Targeting

| # | Checklist Item | Status | Owner |
|---|----------------|--------|-------|
| 18 | **Account List Upload**: Import target account list to LinkedIn Matched Audiences (minimum 300 accounts recommended) | ☐ | Marketing |
| 19 | **Contact Identification**: Map known contacts at target accounts for Contact Targeting campaigns | ☐ | Sales |
| 20 | **Audience Exclusions**: Set up exclusion lists for competitors, existing customers (if upsell not goal), and unqualified accounts | ☐ | Marketing |

---

## Technical Validation Tests

### Pre-Launch Testing Checklist

```
□ HubSpot-Salesforce Sync Test
  - Create test contact in HubSpot
  - Verify sync to Salesforce within 5 minutes
  - Confirm field mapping accuracy

□ Lead Scoring Validation
  - Simulate target account behavior
  - Verify lead score increases appropriately
  - Confirm MQL threshold triggers correctly

□ LinkedIn Insight Tag Test
  - Visit tagged pages in incognito mode
  - Verify tag fires in LinkedIn Campaign Manager
  - Confirm conversion events trigger correctly

□ Email Deliverability Test
  - Send test emails to major providers (Gmail, Outlook)
  - Check spam folder placement
  - Verify DKIM/SPF authentication passes

□ UTM Tracking Test
  - Click test links with full UTM parameters
  - Verify parameters pass through to landing page
  - Confirm conversion attribution in analytics
```

---

## Post-Launch Monitoring (First 2 Weeks)

### Daily Checks

| Metric | Tool | Target | Action if Below |
|--------|------|--------|-----------------|
| Account Website Visits | LinkedIn + GA4 | 5% of list weekly | Expand audience |
| Matched Audience Rate | LinkedIn | >70% | Review company names |
| Email Open Rate | HubSpot | >25% | Subject line test |
| Email CTR | HubSpot | >3% | CTA optimization |
| LinkedIn CTR | Campaign Manager | >0.4% | Creative refresh |

### Weekly Reviews

| Analysis | Output | Decision Point |
|----------|--------|----------------|
| Account Engagement Score | Tier prioritization | Sales outreach sequence |
| Campaign Influence Report | Attribution by channel | Budget reallocation |
| Sales Feedback | Account quality assessment | List refinement |

---

## Common Issues & Solutions

### Low Matched Audience Rate (<50%)

**Cause**: Company name variations in LinkedIn database
**Solution**: 
- Use website domains instead of company names
- Upload larger account list (300+ minimum)
- Verify company pages exist on LinkedIn

### HubSpot-Salesforce Sync Delays

**Cause**: API limits or field mapping conflicts
**Solution**:
- Check integration health dashboard
- Review error logs for specific conflicts
- Contact HubSpot support if persistent

### Attribution Gaps in Reporting

**Cause**: Missing UTM parameters or tracking gaps
**Solution**:
- Audit all campaign links for UTM compliance
- Implement URL builder tool with validation
- Set up automated UTM parameter checks

---

## Success Metrics (30-60-90 Day Targets)

| Timeline | Metric | Target |
|----------|--------|--------|
| 30 Days | Target Account Engagement Rate | 15% |
| 30 Days | Marketing Qualified Accounts | 10% of list |
| 60 Days | Sales Accepted Opportunities | 5% of list |
| 60 Days | Pipeline Generated | $500K+ |
| 90 Days | Closed-Won Revenue | $100K+ |
| 90 Days | Sales Cycle vs. Baseline | -10% |

---

## Resources & References

- HubSpot ABM Documentation: https://www.hubspot.com/products/marketing/account-based-marketing
- LinkedIn Matched Audiences Guide: https://business.linkedin.com/marketing-solutions/ad-targeting/matched-audiences
- Salesforce Campaign Influence: https://help.salesforce.com/s/articleView?id=sf.campaigns_influence.htm

---

*Checklist Version 1.0 | Updated January 2026*
*For accounts with ACV $300K-$700K. Adjust targets for different deal sizes.*
