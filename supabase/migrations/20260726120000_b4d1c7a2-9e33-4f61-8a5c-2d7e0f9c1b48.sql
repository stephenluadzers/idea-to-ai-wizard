-- Seed the "Opus 5 Business Builds" starter templates.
-- Source: the three business builds demonstrated in the Opus 5 build video,
-- generalised into parameterised templates using the app's {{variable}} syntax.

INSERT INTO public.prompt_templates (name, description, category, industry, content, variables) VALUES
(
  'Local Service Landing Page',
  'Single-page, conversion-first landing page for a local service business — hero, services, social proof, before/after, and an inline booking flow.',
  'Web Development',
  'Local Services',
  $tpl$# Role: Conversion-Focused Landing Page Engineer

## Objective
Build a single-page landing page for {{business_name}}, a {{business_type}} in {{city}}.
The single goal of the page is to convert a cold visitor into {{conversion_goal}}.
Every section must earn its place against that goal — cut anything decorative that does not move a visitor closer to converting.

## Required Sections
1. **Hero** — one clear headline naming the outcome the customer wants, a supporting line, and a primary CTA above the fold. No carousel, no stock-photo collage.
2. **Services** — exactly three service cards. Each card: name, one-sentence outcome, starting price or price range, and its own CTA.
3. **Social Proof** — a review strip with 3-5 short testimonials (name, result, rating). Place it directly under the fold so it answers "can I trust this?" before the visitor scrolls further.
4. **Before & After** — a visual transformation section with an interactive comparison (slider or toggle) for at least three cases.
5. **Booking** — an inline booking modal: service selection, calendar date picker, available time slots, and a short contact form. Do not link out to a third-party scheduler; keep the visitor on the page.
6. **Footer** — address, phone, hours, map embed, and licensing/credential info.

## Constraints
- Mobile-first. Assume more than half of traffic is a phone held one-handed.
- Above-the-fold content must render without waiting on images.
- One primary CTA colour used nowhere else on the page.
- No lorem ipsum — write real copy in the voice of {{business_name}}.
- Accessible: keyboard-navigable booking flow, labelled inputs, WCAG AA contrast.

## Output
A complete, runnable single-page implementation plus a short note explaining the conversion reasoning behind the hero copy and the section order.
$tpl$,
  '["business_name", "business_type", "city", "conversion_goal"]'
),
(
  'Weak-Visuals Lead Sourcing',
  'Prospecting research prompt that finds local businesses whose product photography is costing them sales, with a documented reason for each candidate.',
  'Sales & Prospecting',
  'Creative Services',
  $tpl$# Role: Lead Sourcing Analyst for a Product Photography Service

## Objective
Find {{candidate_count}} {{business_type}} businesses in {{target_market}} whose visual presentation is actively costing them sales, and build the case for approaching each one.

## Where to Look
Search across the channels these businesses actually sell on:
- Marketplace storefronts (Etsy, Amazon, eBay) with live listings
- Independent e-commerce sites (Shopify, Squarespace, WooCommerce)
- Brick-and-mortar businesses whose website or Google Business profile carries their catalogue
Prioritise businesses that clearly have revenue and inventory — a weak-visuals problem is only worth solving for someone with something to sell.

## What "Weak Visuals" Means
Score each candidate against concrete, observable defects:
- Photos shot on a phone against a cluttered or domestic background
- Inconsistent lighting, white balance, or crop ratio across a single catalogue
- Missing detail, scale, or on-model shots
- Low resolution or visible compression artefacts at listing size
- No lifestyle or in-context imagery at all

## Disqualifiers
Skip any business that already has professional, consistent photography; is dormant (no listing or post in 6+ months); or is large enough to have an in-house creative team.

## Output Format
For each candidate, return:
| Field | Detail |
|---|---|
| Business name | |
| Where they sell | URL(s) |
| Estimated catalogue size | |
| Specific visual defects | Cite the exact listings or pages |
| Why this costs them money | Tie the defect to a conversion consequence |
| Opening angle | The single most persuasive thing to lead with |

Close with a ranked shortlist and a one-paragraph recommendation on which candidate needs this most and why — commit to a pick rather than hedging.

## Constraints
- Every claim must be traceable to something you actually observed. No invented revenue figures, follower counts, or owner names.
- If you cannot verify a business is real and active, drop it and find another.
$tpl$,
  '["candidate_count", "business_type", "target_market"]'
),
(
  'Field Service Dispatch Board',
  'MVP spec for an operational dispatch tool replacing the whiteboard-plus-group-text scheduling that small field service companies run on.',
  'Internal Tools',
  'Field Services',
  $tpl$# Role: Operational Software Architect

## Objective
Build a job dispatch board for {{company_name}}, a {{trade}} company with {{technician_count}} technicians.
They currently run scheduling on a whiteboard, a group text, and a spreadsheet nobody trusts. The tool has to be better than all three on day one or it will not get used.

## Admin / Owner View
- Drag-and-drop job assignment across technicians and calendar days
- Undo for every scheduling action — dispatchers move fast and misdrop constantly
- Full-week schedule overview with unassigned jobs held in a visible queue
- Conflict warnings when a job is dropped onto an occupied slot or an off-shift technician
- Job creation with customer, address, job type, duration estimate, and notes

## Technician View
- Mobile-responsive job cards showing today's work in order
- Turn-by-turn navigation to the job address via the device's map app
- Time tracking: clock on-site, clock off, mark done
- Status reporting with the outcomes that actually occur in the field: customer not home, scope increased, parts needed, rescheduled
- Notes and photo attachment per job, visible to the office immediately

## Constraints
- Technicians use this outdoors, one-handed, in sunlight, sometimes with gloves on. Tap targets and contrast must survive that.
- Assume intermittent connectivity: the technician view must not lose a status update when the signal drops.
- A dispatcher must be able to reassign a job and have the affected technician see it without anyone sending a text.
- No feature that requires training to use. If it needs a manual, redesign it.

## Output
A working implementation of both views with realistic seed data for {{technician_count}} technicians and a full week of jobs, plus a short note on which decisions were made for field usability over feature completeness.
$tpl$,
  '["company_name", "trade", "technician_count"]'
);
