# AI-Generated Website Design Patterns to Avoid
**Document:** 02-ai-design-patterns-to-avoid.md
**Prepared:** June 2026
**Purpose:** Design guardrails for the IndoPanda AI standalone site — so it reads as human, credible, and culturally grounded rather than as a vibe-coded template.

---

## Why This Matters

By 2025–2026, a recognizable visual and copy grammar has emerged from AI website generators, component libraries (Shadcn/UI, Tailwind UI), and no-code builders. Audiences — especially active mobile-internet users in Indonesia — have absorbed enough of the web to feel when a site was generated rather than designed. For an education brand selling trust and expertise, looking like a template is an immediate credibility loss.

This document catalogs the specific patterns to actively avoid, organized by category.

---

## 1. Color & Gradients

The single most identified visual marker of AI-generated design in 2025–2026 is the **purple-to-blue gradient**. AI tools trained on SaaS landing pages have learned this color range is "safe," and it now saturates hero backgrounds, CTA buttons, accent lines, and animated gradient text.

**Avoid:**
- Lavender/indigo gradient backgrounds in the hero or section dividers
- Gradient text on headings — decorative, kills scannability, instantly signals AI generation
- "Tailwind Blue" (`#3B82F6`) as the default primary accent with no brand rationale
- Dark backgrounds with colored neon box-shadow glows around cards or sections
- Warm cream/beige (`#FAF9F6`, `#FFFBF0`) used by reflex as the "tasteful" surface color — now the default AI light-mode background
- Glassmorphism: backdrop-filter blur on cards, especially on Android mid-range devices (dominant in Indonesia) where it degrades performance visibly

**For IndoPanda specifically:** Purple carries no positive cultural resonance in Indonesian or Chinese contexts. Red and gold carry strong affinity for Chinese cultural identity. The palette should be grounded in those associations.

---

## 2. Layout Structure

The canonical AI page architecture is now universally recognized as a template signal:

> Hero → Trust logos → Three feature cards → Testimonials → Pricing table → Footer

**Specific structural patterns to avoid:**
- Centered hero with H1 + subheading + two equally sized buttons — and nothing else
- A small pill or badge floating *above* the H1 (e.g., "Trusted by 10,000+" or "Now in beta")
- Three-column card grid with uniform `border-radius: 16px` and identical padding on every card
- **A thick colored border on one side of a rounded card** — identified across multiple design audits as the single most recognizable AI UI tell
- Bento grid layouts — saturated by 2026
- Alternating text-left / image-right sections repeated identically throughout the page
- Excessive card nesting: cards inside sections inside cards, each with their own padding, border-radius, and drop shadow

**On spacing:** Applying the same 16px border-radius and 24px padding uniformly to every element (buttons, cards, images, inputs) with no hierarchy of spatial breathing is a template tell. Deliberate variation signals intentional design.

---

## 3. Typography

**Inter** is the default typeface in nearly every AI tool, component library, and website builder. When used as the sole typeface with no typographic decisions beyond weight, it reads as an unstyled default.

**Avoid:**
- Inter or Roboto as the sole typeface with no deliberate pairing
- Space Grotesk or Geist Serif in italic used as the accent/emphasis style for a single decorative word in the hero headline — the "AI startup landing page" signature
- Oversized italic serif as the dominant hero headline weight (attractive in 2023, now everywhere)
- Tiny uppercase, wide-letter-spaced label immediately above the H1 (e.g., "THE FUTURE OF LEARNING")
- All-caps section headers throughout (e.g., "FEATURES", "HOW IT WORKS", "TESTIMONIALS")
- Monospace fonts used decoratively throughout to signal "technical" or "digital"
- Uniform type treatment: same weight, same size, same line-height throughout — no hierarchy

**Note:** Typography is the fastest single lever for escaping the AI template aesthetic. Replacing Inter with a typeface that has genuine personality transforms a page immediately.

---

## 4. Motion & Animation

**Avoid:**
- Scroll-triggered fade-in animations on every section — overused to meaninglessness
- Bouncing buttons, wiggling icons, floating animated badges
- Animated gradient text
- Text reveal / cinematic type animations in the hero
- Hover states that do nothing at all
- Buttons that snap (no easing curve) on hover
- Any animation that exists for its own sake rather than to orient or inform the user

---

## 5. UX & Page Structure

### Section Templates to Avoid
- "How it works" sections with numbered steps (1, 2, 3) using identical icon-heavy cards and no differentiation between the steps
- Stat banners with large numbers ("2,356+ students") presented as raw data with no human story attached
- FAQ sections as a plain accordion dump with no editorial voice or sequencing
- Sidebar layouts using emoji as section or bullet-point icons

### CTA Anti-Patterns
- Two equally weighted CTAs creating decision paralysis: "Get Started" and "Learn More" at the same visual size
- Button copy: "Get Started," "Start for Free," "Discover More," "Explore Now," "Begin Your Journey" — present on nearly every AI-generated site
- Generic imperative labels that name an action but describe no outcome

---

## 6. Copy and Micro-Copy Clichés

These phrases and structures are the fastest signals of AI-generated writing. Many are so common they have become invisible to writers — which is why auditing copy against this list is necessary.

### Opening Phrases to Delete on Sight
- "In today's fast-paced digital landscape..."
- "In a world where..."
- "Are you struggling with..."

### Hero Headline Templates to Avoid
- "Build the future of [X]"
- "Your all-in-one platform for [X]"
- "Scale without limits"
- "Transform the way you [do X]"
- "The smarter way to [do X]"
- "Unlock your potential" / "Unlock [anything]"
- "[X] made simple" / "[X] made easy"
- "Empowering [audience] to [verb]"

### Buzzword List (Search and Replace)
The following words appear in every AI copy audit as immediate flags. Replace with plain language:

| AI Word | Plain Alternative |
|---|---|
| seamless / seamlessly | smooth, effortless, or describe the specific experience |
| leverage | use |
| cutting-edge | (describe what it actually does) |
| best-in-class | (cite the evidence or drop it) |
| game-changer | (show, don't label) |
| empower / empowering | help, enable |
| harness | use, apply |
| innovative / innovation | (describe what's actually new) |
| unlock | (verb the specific action) |
| actionable | practical, specific |
| utilize | use |
| curated | selected, chosen, designed |
| comprehensive | complete, full |
| robust | strong, reliable |
| transformative | (show the transformation) |
| streamline | simplify, speed up |

### Structural Patterns That Signal AI Writing
- "It's not just X — it's Y" (drama without substance)
- "No X. No Y. Just Z."
- "More than just a [category], it's a [aspirational category]"
- **The Bold-term: one-sentence explanation list format** — identified across multiple sources as the single most recognizable AI writing pattern
- "Whether you're a beginner or an expert..."
- "Take the first step toward [aspirational outcome] today."

---

## 7. Overused Component Patterns

### Hero Sections
- Full-width blue-to-purple gradient background
- Abstract 3D blob or floating geometric shapes as decoration
- "Dashboard mockup" screenshot floating in a tilted device frame
- Small social proof pill showing avatars + "Join X,XXX users"

### Feature Grids
- Exactly 3 or 6 cards, all identical size, all with a small icon at top
- Icons sourced from a single flat library (Heroicons, Lucide, Feather) at uniform 24px stroke weight with no visual personality

### Testimonials
- Three-column grid of quote cards, all the same height
- Five-star rating on every card as a row of star icons
- Headshot that looks like a LinkedIn profile photo
- Quote describing an emotion ("I love this product") rather than a specific result

### Pricing Cards
- Three-tier layout: Starter / Pro / Enterprise or Basic / Plus / Premium
- Middle card highlighted with a purple gradient or "Most Popular" badge
- Feature comparison list with green checkmarks and gray X marks

### Footer
- Four-column link dump with no personality
- "No spam, unsubscribe anytime" in small gray text under the newsletter input

---

## 8. Imagery and Illustration Clichés

### Stock Photography to Avoid
AI image generators and stock libraries converge on a small set of archetypes. For education sites, the specific clichés are:

- Diverse group of smiling people looking at a laptop in an impossibly well-lit coworking space
- Single person with headphones looking determined at a screen
- Teacher pointing at a whiteboard with attentive students
- Graduation cap or diploma imagery for "achievement" sections
- Globe or map imagery for "global" or "international" sections

### AI-Generated Illustrations
AI illustrations have a specific tell: **slightly too smooth, slightly too symmetrical, with a plastic quality that reads as inhuman**. Specific patterns:

- Abstract 3D blobs and amorphous shapes floating over light backgrounds
- Floating isometric device illustrations (laptop, phone, tablet) with no contextual grounding
- Inflatable / claymation 3D rendered icons — trendy 2023–2024, now saturated
- Gradient mesh orbs as background decoration
- "Clay" style 3D rendered icons with identical uniform lighting and shadow direction

---

## 9. Education / Language Learning Site Clichés

### Visual Clichés in EdTech
- Progress bars and completion percentages used purely as decoration in the hero
- Gamification badges (trophies, flames, stars) in the hero section
- Flashcard or quiz UI mockups floating as hero visuals — used by Duolingo and now every competitor
- Confetti and celebration animations
- "Road map" graphics showing a learning journey with labeled waypoints

### Copy Clichés in Language Learning
- "Speak Mandarin fluently in [X] days"
- "Learn Mandarin the natural way"
- "Immersive language learning"
- "From zero to conversational"
- "Your journey to fluency starts here"
- "Break the language barrier"
- "Connect with culture, not just words"
- Using "你好" (Nǐ hǎo) as a visual hook in the hero — every competitor does this

### Trust Signal Clichés in Education
- "Certified teachers" without showing actual named people and their credentials
- "Native speakers" as a plain text badge without context
- "HSK-aligned curriculum" without explaining what that means to a first-time parent
- Statistics without stories: "95% of students improve their score" with no named person attached

---

## 10. Patterns That Fail in the Indonesian Market Specifically

### Layout for Bahasa Indonesia
- AI templates are designed for English copy. Indonesian translations run 2–3× longer. Narrow cards, short button labels, and compressed hero subheadings break at Indonesian text lengths. Budget layout space accordingly.

### Performance on Android Mid-Range
- Glassmorphism (backdrop-filter blur), heavy CSS animations, large gradient backgrounds, and autoplay video perform poorly on the Android mid-range devices that dominate Indonesia's market. AI-generated templates frequently use these without performance consideration.

### Trust Signal Hierarchy for Indonesian Audiences
- Indonesian audiences place strong weight on **institutional affiliation, formal credentials, and named real people**. Generic AI trust signals (logo walls, anonymous star ratings, "thousands of users") underperform significantly compared to a named teacher with a real photo and stated qualifications.

### Color and Cultural Context
- Purple-dominant design signals tech startup, not educational credibility. For a Mandarin education context, red and gold carry genuine cultural resonance. The brand palette should reflect this.

### Whitespace Expectations
- Excessive whitespace can read as "empty" or "unfinished" to Indonesian audiences more accustomed to information-dense layouts. Western minimalism templates often feel underbuilt in this market.

---

## Quick Reference: AI Default vs. Authentic

| Element | AI Default (Avoid) | Authentic Alternative |
|---|---|---|
| Typography | Inter, uniform weight throughout | Opinionated typeface; deliberate weight and size hierarchy |
| Color | Purple-blue gradient hero | Deliberate brand palette; red/gold for cultural resonance |
| Hero headline | "Unlock your potential / Transform your learning" | Specific, conversational; addresses a real student or parent concern |
| Imagery | Stock laptop group, smooth 3D blobs | Real teacher and student photos; local Indonesian context |
| Layout | Rigid 6-section template | Section order driven by the audience's decision journey |
| Icons | Uniform 24px Heroicons/Lucide library | Custom or visually differentiated illustration style |
| Testimonials | Anonymous 5-star card grid | Named student or parent with specific outcome (e.g., passed HSK 2 in 8 weeks) |
| CTA | "Get Started" / "Learn More" | "Book a Free Trial" / "See the Class Schedule" |
| Copy tone | Benefit-list bullets, "seamless," em-dash drama | Conversational, specific, reads aloud naturally in Bahasa Indonesia |
| Trust signals | "Trusted by X users," logo soup | Named teachers, specific student results, institutional affiliations |

---

## Sources

- [AI Slop Web Design: Complete Guide to Spotting and Fixing Generic Websites (2026)](https://www.925studios.co/blog/ai-slop-web-design-guide)
- [AI Design Slop: 15 Patterns That Out Your App as Vibe-Coded](https://www.developersdigest.tech/blog/ai-design-slop-and-how-to-spot-it)
- [Slop | Impeccable](https://impeccable.style/slop/)
- [Anti-patterns | Impeccable](https://impeccable.style/anti-patterns/)
- [Why AI Websites All Look the Same (And When It Matters)](https://axe-web.com/insights/ai-website-design-sameness/)
- [What's Wrong with AI-Generated Websites](https://freshlybrewed.co/insights-news/ai-generated-websites/)
- [5 AI Website Design Tips For Websites That Doesn't Look AI-Built](https://unpromptable.substack.com/p/5-ai-website-design-tips-for-websites)
- [2025 AI Landing Page Pitfall: 5 Strategies to Escape 'AI Slop'](https://www.monet.design/blog/posts/escape-ai-slop-landing-page-design)
- [Anti-AI Design Trends 2026: 5 Ways to Make Your Brand Look 'Human'](https://crea8ivesolution.net/anti-ai-design-trends-2026/)
- [2025 Design Trends Point to a Culture That's Already Tired of AI](https://tartan.gordon.edu/2025-design-trends-point-to-a-culture-thats-already-tired-of-ai/)
- [List of 300+ AI Words, Phrases and Sentences to Avoid (2026)](https://www.contentbeta.com/blog/list-of-words-overused-by-ai/)
- [When creating images, AI keeps remixing the same 12 stock photo clichés | Science/AAAS](https://www.science.org/content/article/when-creating-images-ai-keeps-remixing-same-12-stock-photo-cliches)
- [How Southeast Asian cultural diversity is shaping global design trends](https://brandripe.com/blog/172/how-southeast-asian-cultural-diversity-is-shaping-global-design-trends)
- [UI/UX in Southeast Asia: 14 eCommerce Localization Tips](https://www.tmogroup.asia/insights/ecommerce-ux-localization-southeast-asia/)
- [Web design trends 2026: kinetic type, broken grids and the return of visual personality](https://elements.envato.com/learn/web-design-trends)
