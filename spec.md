# Scale Hike Consulting

## Current State
New project. No existing code.

## Requested Changes (Diff)

### Add
- Full company website for Scale Hike Consulting, a Jharkhand-based consulting firm
- Hero section with company tagline "Empowering Growth. Enabling Success."
- Core Services section with 4 service categories:
  1. Job Recruitment & Hiring Solutions (4 sub-services)
  2. Education Sector Expertise (4 sub-services, special focus)
  3. Digital Marketing Services (4 sub-services)
  4. Licensing Services for Jharkhand (4 sub-services)
- "Why Choose Us?" section with 4 trust points
- "We Mostly Deal In" tag/pill section: Education, Jobs, Legal Services, Business Compliance, Digital Growth
- Contact/Office Details section:
  - Head Office address in Gomoh, Dhanbad, Jharkhand
  - Branch Offices: Bokaro & Ranchi
  - Two phone numbers
  - Website and email
- Contact inquiry form (name, phone, email, message, service interest dropdown) stored in backend
- Navigation bar with links to each section
- Footer with company info and contact

### Modify
- None

### Remove
- None

## Implementation Plan
1. Backend: Store contact form submissions (name, phone, email, message, service interest, timestamp)
2. Frontend:
   - Sticky navbar with company name/logo and section links
   - Hero section with headline, tagline, and CTA button
   - Services section with 4 cards (each expanding sub-services)
   - Why Choose Us section with icon+text grid
   - Deals In pill/tag row
   - Contact section with form and office details side-by-side
   - Footer
3. Form submissions saved via backend canister call
4. Responsive layout for mobile and desktop
