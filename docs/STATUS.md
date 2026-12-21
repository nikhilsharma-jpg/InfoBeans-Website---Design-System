# Status

## Built
Button, TextField, SearchInput, Checkbox, Switch, Chip, Tabs, Accordion, Pagination, CardBase, Icon; colour, spacing and typography tokens.

Batch 2 (navigation and footer): Logo, ExponaTab, NavBar, MobileHeader, MenuLink, NewsletterSignup, Footer.

Batch 3 (cards): PressCard, QuestionCard, IndustrySolutionCard, TeamMemberCard.

## Not built yet
See [FIGMA_COVERAGE.md](FIGMA_COVERAGE.md) for the current page-by-page list.

No Select, Dropdown, Radio, Modal, Alert or Tooltip component was found in Figma by name, so none is built.

## Differences from Figma and additions
- Focus outlines on Button, Switch, Tabs, Accordion and Pagination are additions; Figma defines none.
- TextField small/large are 66/106px tall (sum of the Figma layers); the Figma frames say 68/104.
- Disabled outline icon-only Button keeps one arrow icon; Figma swaps to another.
- Pagination page-range logic and Prev/Next disabling are additions.
- Tabs renders the tab list only; panels and their ARIA linking are up to the app.
- Gradient angles are assumed.
- Some values are component measurements, not Figma variables, and remain literal in the CSS.
- No breakpoint, grid or shadow definitions exist in Figma.

## Batch 2 notes
- NavBar: the open item is underlined and keeps its chevron. In Figma every open state also shows a close icon on "Disciplines", which looks like a leftover, so it is not coded. Please confirm.
- NavBar is desktop only (1728 layout, spacing shrinks down to a min width of 1100, see v0.7.0). Figma has no tablet variant; MobileHeader covers 390px.
- ExponaTab outline is redrawn as a gradient stroke from the Figma path and is an approximation of the Figma shape. The rail gradient stops are read from Figma; the exact blur texture is not reproduced.
- Footer: Figma's desktop footer sits inside a taller frame (extra 300px bottom padding for overlap with other blocks); only the content area is built. Link groups collapse to accordions at 768px, a breakpoint I chose.
- Footer mobile in Figma lists "Solutions" where desktop lists "Innovation"; group titles are content, passed in by the app.
- NewsletterSignup: Figma's Subscribed state keeps the red button; coded as a non-submitting button. Mobile and desktop headings use different Figma styles; desktop uses body/large.
- MenuLink: Figma's resting arrow is 20% opacity; coded as hidden until hover or focus.
- Footer text styles named "Desktop/Headings/h6" and "infobeans.ai/Semantic/Heading 6" are not in the library's 33 text styles; values were copied from the layers.

## Batch 3 notes
- PressCard: Figma's Hover state shows a Visit button. Coded as a callback (`onVisit`) revealed on hover and keyboard focus; it is a button, not a link. The date column gap (325px) collapses to a stacked layout under 900px, my choice.
- QuestionCard: the outline and pink shadow are approximated with borders, an inset shadow and gradient diagonals; they are not the exact Figma vectors. Stacks under 640px, my choice.
- IndustrySolutionCard: the tag font (12px, 0.05em) is read from the layer; the style "Desktop/Label/Small Uppercase" is not in the library's text styles.
- TeamMemberCard: the "WOW" mark in Figma is a styled logo; coded as bold red text. Colours #2e2b3a and #6f6c7d are not variables. Grey body text on cream is about 4.2:1, under WCAG AA 4.5:1 (axe flags it). Needs a design decision.
- Case Study Teaser Card was built in v0.10.0.

## Accessibility
Automated axe run over all 29 stories flags one rule: brand red (#ea1b3d) on white is 4.44:1, just under WCAG AA 4.5:1 for normal text. This is a Figma colour and needs a design decision. Screen-reader testing has not been done.

## Figma component inventory (from the 14 Dec 2026 audit)

**Website Components:** Button (36); Input field (15); Input (2); Switch (8); checkbox (12); Chips (6); Accordion (2); Card base (2); Tab (margin) (12); Icons lines (12); Pagination; Nav Bars (7); Mobile Header (2); Expona web Drawer (4); Expona mobile drawer; Privacy Consent Panel; Footer (2); Full Footer; updates/footer (3); subs (9); Footer (mobile); Wow box animated

**Home Page:** Background (4); Badge (6); Menu / Wow Story Cube; Menu / Accordion Row (Mobile); Menu / Mobile Header; Menu / Link Column (1); Menu / Partners Block (Mobile) (1); Menu / Partners Strip (Desktop); Footer links (2); Newsletter signup (3); Nav Link (4); Menu / Link Item (Mobile); Menu / Link Group (Mobile) (1); Case Study Teaser Card (2); What We Ship / Case Study Carousel (5)

**Services:** Service Hero (7); Services Section (+Mobile); Accordion Toggle / Icon (2); Service Accordion (2); Offerings sections (Default 4, GCC 2, High-Tech 3, Detail Blocks 4, Single); Challenge & Outcome (5); Enterprise Capabilities Accordion (4); Large Testimonial (2); Homepage / Case Studies (8); Partner Logo Strip; Dark Section with Cards (2); Questions Section, Question Card (+Mobile); Leadership Card (+Mobile); Case Study Cards (3); Case Study Card mobile (2); Testimonial (+Mobile); Readiness Cards ×3 (+Mobile); Enterprise Readiness Section (+Mobile); Industry Solutions (+Mobile); Enterprise Readiness Cards (6); Step Indicator (3); Step Indicator 2; Testimonial Client Logo (8); City Preview (2); Enterprise Platforms (2); Platform Practices (5); Client Logos List (3); case studies mobile (3); Mobile case study card (2); Project Showcase Hero (6); App, app-mobile

**Blog:** featured blog; blog list; featured; all-articles; Container; Background (2); Background+HorizontalBorder (2); Blog text

**Career & Contact:** our locations; mobile-where-to-find-us; Section Header Variant (2); Press / Award Card (2); career listing cards (3); Careers CTA Banner (3); Hero (3); FILTER SELECTION (+mobile); Values_Section ×2; Career Listings Row List; job-list-mobile; Main; Hero; Job Container; Job Detail Sidebar; Job Body; Job Application Form; cards (10)

**Expona:** Chat Dots (5); Chat Input Field (3) + Dark (3); Chat Response (2) + Dark (2); Floating button (2); Ask Question Prototype (10) + Small (10); Blinker (2) ×2; Input Field (2); IB logo (2); Header (2); Bottom Section (2); Icon chat; Expona logo (2); Icon Arrow; Language (2); Bottom Drawer; question card (1); Suggested Prompt Button (2); 6 mobile chat parts

**WOW Story:** Story rail (4); WOW box; Sparkle; Name block; Story content; Story title/body (mobile); Story portrait (4); Story card photo (4); Story progress (4); Next story; Story card square (2); Background blur (2); Story card; Story photo hero (4)

**Enterprise readiness:** Practices / Card Stack (5); Delivery Confidence / Accordion (4)

**Case Study:** Experience Showcase (5); Research Sequence (4); Finding Card; Challenge Narrative (4); Headline / Typewriter Reveal (46); Decision Point (2)

**Product pages:** Key Features; Stages Timeline; Product Benefits (+Mobile); Metric Row Mobile; Benefits Card Pair; BT capabilities (2); ticker; Product Intro Banner (2); Banner Logo (4)

**True Stories:** Background+HorizontalBorder (3); Template / Testimonial (2) + single; FILTER SELECTION (3); Project Search; filter-drawer; Publisher Name

**Foundation components:** ITEP Hero; Metric Rows (2); Metrics Container; Section; Content / Split Feature; Image stack; Content Sequence (3); Container 01; DisciplinesSection ×2; Form; Card with CTA; Team member card

## v0.4.0 – Cards batch 2
Built: TestimonialCard (desktop layout; it stacks and shrinks padding under 900px, as there is no mobile spec extracted yet), ReadinessCard (Top Left variant only), JobListingCard (default, compact, hover via :hover/:focus-visible), CtaCard.
Badge was added in v0.5.0 (composed from props; media is a slot, the ribbon is CSS). Not built at the time: ReadinessCard variants, Testimonial mobile and Leadership Card (all added in v0.8.0), and the Case Study Teaser Card.
Differences / notes:
- JobListingCard hover gradient is approximated with literal stops from the Figma screenshot (Figma uses an image fill); not a token.
- axe color-contrast: Testimonial eyebrow (brand red on cream), ReadinessCard number (#a9a5ae, taken from Figma), compact JobListingCard Apply (white on brand red). Values follow Figma; a design decision is needed.
- No pixel-measurement check was run for this batch; compared by eye against Figma screenshots.
- Badge: axe color-contrast on the white-on-brand-red CTA (follows Figma).

## v0.6.0 – Career batch, part 1
Built: SectionHeader, RoleCard, JobInfoList, JobApplicationForm.

**Not yet run through `npm run check`.** Package installs were unavailable where this was written, so the typecheck, Vitest (`src/components/career.test.tsx`), library build, Storybook build and axe have not been run on this batch. The components were bundled with esbuild and checked in Chromium (sizes, form submit, reset, Apply click, no sideways scroll at 390px), compared by eye with Figma in a fallback font (Lexend was not available).

Differences / notes:
- SectionHeader: Figma has no small-screen variant; it stacks under 900px, our choice. The number shows only with a description, as in Figma.
- RoleCard: Apply is a button with an `onApply` callback, not a link. No hover state beyond the Button's own.
- JobApplicationForm: Figma draws 4px input corners here while the TextField set is square; the form follows its own frame. (An earlier note said only a 390px frame exists. That was wrong: the desktop layout is in `Job Body`, see v0.7.0.)
- JobApplicationForm additions: chosen file name replaces the upload label; `privacyHref` links "Privacy Policy"; number inputs have a minimum of 0; focus outline on the upload control. The 5 MB limit is stated but not enforced. The resume is optional.
- JobApplicationForm: "Current CTC (Annually)*" is shown with a space before the asterisk, like the other labels.

## v0.7.0 – Career page finished
Built: ContactHero, LocationsSection, CareersCtaBanner, CultureHero, RoleSection, ValuesSection, JobList, FlipCard, JobDescription, ShareLinks, JobDetail; `layout="columns"` on JobApplicationForm; `link` icon.

**Not yet run through `npm run check`** (same reason as v0.6.0). Typecheck, Vitest (`career.test.tsx`, `career2.test.tsx`), library build, Storybook build and axe have not been run. Every story was rendered with esbuild in Chromium, the main interactions were clicked through, the new components were checked for sideways scroll at 414px, and five desktop frames were compared by eye with Figma in a fallback font.

Please confirm:
- JobApplicationForm: the desktop frame has 8 fields (no Current or Expected CTC), the 390px frame has 10. Both layouts show all 10 for now.
- ValuesSection: Figma labels all four values "[01]". They are numbered 01–04 here.

Images, video and the globe are slots the app fills: LocationsSection `media`, CareersCtaBanner `media`, CultureHero `items`, FlipCard `front`/`back`, ContactHero path `icon` (the small red icons at 390px).

Not in Figma, so our choice:
- Layouts between the 390px and 1728px frames, and the desktop grid of ValuesSection (only a 390px frame exists).
- LocationsSection: expanded row content (`details`, optional).
- FlipCard: flips on click or Enter.
- ContactHero: Enter sends the question; a path without `href` is a button.
- Focus outlines on the new controls.

Differences:
- CultureHero: the two small decorative images in Collage 1 are not built. Under 640px only two cards are drawn.
- RoleSection: the Figma frame is named "Filter selection" but has no filter controls.
- JobList: at 390px Figma draws the first Apply underlined; all are primary here.
- JobDetail: it has its own tabs, styled differently from `Tabs`. The 390px frame has no share row and a full-width Apply; the app decides that through `overview`.

Fixes:
- NavBar: the "Ask Expona" tab covered links below about 1440px. Spacing now shrinks with width; positions at 1728px are unchanged to within 1px.
- JobListingCard: the global link hover underlined the whole card.

## v0.8.0 – Services page, batch 1
Built: QuestionsSection, EnterpriseReadinessSection, IndustrySolutionsSection, LeadershipCard. Added the Middle, Bottom Right and 390px forms of ReadinessCard and the 390px forms of QuestionCard, IndustrySolutionCard and TestimonialCard.

**Not yet run through `npm run check`** (tests for this batch are in `services.test.tsx`). Stories were rendered with esbuild in Chromium and compared by eye with Figma in a fallback font.

Changes to existing components, to match Figma:
- QuestionCard: full grey outline, shadow outside the card, label at 50% opacity, and side by side at 390px (it used to stack).
- IndustrySolutionCard: a dashed bottom line only (it had a solid box).
- ReadinessCard: outline on all sides.
- TestimonialCard: under 640px there are no notches, divider or capitals.

Notes:
- The QuestionCard label at 50% opacity is about 2.7:1 contrast, below 4.5:1. Kept as designed.
- LeadershipCard: the portrait is a slot and expects a cut-out image. The gradient accent angle is approximate. Layouts between 390px and 1310px are our choice (two-column from 900px).

## v0.9.0 – Services page finished
Built: ServiceHero, ServicesSection, ServiceAccordion, OfferingSteps, ChallengeOutcome, CapabilitiesAccordion, PlatformPractices, DarkListSection, CaseStudyCard, CaseStudyShowcase, StepIndicator, LargeTestimonial, LogoStrip, CityPreview, TalentHubs, ShowcaseHero.

**Not yet run through `npm run check`** (tests for this batch are in `services2.test.tsx`). Stories were rendered with esbuild in Chromium, interactions clicked through, and main layouts compared by eye with Figma in a fallback font. Not every variant was compared side by side.

Behaviour the app has to supply:
- OfferingSteps and ChallengeOutcome take `step`. Figma's variants are scroll positions; connect `step` to scroll in the app. Without `step`, all content is listed.
- All art, photos, logos and video are slots. Figma's illustrations are not exported.

Differences from Figma:
- Colours with no token are written as values: case study gradients and coral, TalentHubs greens, one card tint in PlatformPractices.
- White text on the coral end of the case study gradient is about 3:1 contrast, below 4.5:1. Kept as designed.
- The ShowcaseHero headline is centred; in Figma its two lines sit left of centre, at different offsets.
- CityPreview expands on hover and keyboard focus.
- The case study card stack and the gradient accents are approximated with CSS.
- TalentHubs is a real table, and becomes one card per city on narrow screens.
- Phone layouts of the open case study card keep the title above the impacts.

## v0.10.0 – Home page, menus and footers
Built: SiteMenu, MenuColumn, MenuAccordionRow, PartnersStrip, WowStoryCube, WowBox, ExponaDrawer, FullFooter, FooterBanner, PrivacyConsentPanel, CaseStudyTeaserCard. CaseStudyCard gained `logo` and `tone` (Figma "Background"); CaseStudyShowcase gained `browse` and touch swipe ("What We Ship / Case Study Carousel").

**Not yet run through `npm run check`** (tests in `home.test.tsx`).

Differences from Figma:
- Partner badges, client logos, avatars and video are slots.
- The footer banner sound wave and the WowBox animation are CSS approximations. The box art itself is exported geometry.
- The carousel shows one card at a time, without the slivers of the neighbouring cards.
- Menu layouts between phone and desktop width are our choice (columns from 900px).

## v0.11.0 – Expona
Built: ExponaChatInput, ExponaChatResponse, ExponaChatQuestion, ExponaInputField, ExponaHeader, ExponaBottomSection, ExponaFloatingButton, ExponaTypingDots, ExponaLogo, PromptTypewriter, SuggestedPrompt, LanguageSwitcher, BottomDrawer, Blinker. Added chat, globe and arrowUpRight icons. "question card" is QuestionCard; "IB logo" is Logo; "Mobile / Header" is ExponaHeader.

**Not yet run through `npm run check`** (tests in `expona.test.tsx`). These are interface parts only; no chat service is connected.

Gaps:
- The official "expona" wordmark artwork is not exported. ExponaLogo sets the name in type; pass `wordmark` to use the artwork.
- "Mobile / Status Bar" and "Mobile / Keyboard (iOS)" are operating-system parts and are not built.
- The copy icon is drawn here; Figma's layer could not be exported.
- Animations (dots, typewriter, caret) follow the Figma states with our own timing.

## v0.12.0 – WOW Story
Built: StoryContent, StoryCard, StoryPhoto, StoryBackdrop, StoryRail, StoryProgress, NameBlock, NextStory, Sparkle. "WOW box (open)" is WowBox. Mobile title and body are StoryContent at narrow widths.

**Not yet run through `npm run check`** (tests in `wowstory.test.tsx`).

Gaps:
- Portraits, card cut-outs and the background texture are images, so the app passes them in.
- #5a2032 (end of the square card gradient) has no token and is written as a literal.
- StoryRail draws seven lines as in Figma; only the lines that have a story are buttons.
- The "Read WOW story" frames on this page are not components in Figma and are not built.

## v0.13.0 – Blog, True stories, Foundation, Enterprise readiness
**Not yet run through `npm run check`** (tests in `blog.test.tsx` and `foundation.test.tsx`).

Gaps:
- Filtering, paging, search and form sending happen in the app; these components only report choices and values.
- FoundationForm: Figma gives no choices for Marital Status, State, City, Qualification or Family Income, so they are passed in `options`. File size and type limits must be enforced by the server. The form collects identity documents and income, so the app needs its own consent and data handling.
- The Foundation logo artwork is not exported; pass `logo`.
- Certification badges, photos and videos are passed in.
- Figma copy to fix at source: "Your should be age 15 or above" (the story reads "You should").
- StorySteps uses sticky positioning for the Step=1 to 3 sequence; PracticeStack changes card when its title is chosen. Figma shows the states, not the motion.

## v0.14.0 – Case Study and Product pages

Built: TypewriterHeadline, ExperienceShowcase, FindingCard, ResearchSequence (also covers "BT capabilities"), ChallengeNarrative, DecisionPoint, KeyFeatures, StagesTimeline, MetricRow, BenefitsCardPair, ProductBenefits (also covers the Mobile frame), Ticker, ProductIntroBanner.

**Not yet run through `npm run check`.** No typecheck, tests, builds or axe. Stories render in a local esbuild preview with no errors and no sideways scroll at phone width.

Fix this before release:
- DecisionPoint: "There's more we can explore together." and the LinkedIn link are cream-mist on cream-light in Figma, so they are practically invisible. Kept as drawn; the design needs a darker colour.

Figma copy to confirm:
- "41% faster in support dependency" reads wrong.
- Research Sequence steps 1, 3 and 4 share the title "ServiceNow Experience Audit".
- "Your should be age 15 or above".
- Stages Timeline repeats the same placeholder stage.

Gaps:
- #042a59 (ExperienceShowcase) and #5a2032 have no token.
- Banner Logo artwork (Qava, BeanTrail, Stanza, Spacewarp) is not exported; ProductIntroBanner takes `logo`.
- Sticky and scroll-driven behaviour is our reading of the Figma step frames.

## Coverage check (16 Dec 2026)

All 197 Figma components are listed in FIGMA_COMPONENT_MAP.md: 194 have a code component, 3 are not built (phone status bar, iOS keyboard, product logo artwork).
This checks that each item has a home. It is not a side-by-side check of every variant. The six "Enterprise Readiness Cards" positions use ReadinessCard's three notch styles and were not compared one by one.

## v0.14.1 (audit correction batch 1)
- Footer styles no longer apply to the whole page. Its `a` and `ul` rules are limited to the footer.
- Components that had been borrowing those rules now set their own link styling.
- Bullets are back in FindingCard, ResearchSequence and ArticleBody, and the LeadershipCard LinkedIn link is underlined, as in Figma.
- Not run for this version: typecheck, tests, library build, Storybook build, accessibility scan.

## v0.15.0 (audit correction batch 2: stacked and layered components)
- PracticeStack: later cards are hidden until their stage; on wide screens at least 700px tall the section pins and adds one card per scroll step. Card size, offsets, shades and type follow Figma.
- ChallengeNarrative: on wide screens the parts appear one at a time, with a diamond added for each. Phone and short-screen layouts keep every part visible.
- CaseStudyCard: `count` (1, 2, 3). PlatformPractices: `activeCard` (1 to 5) and `stack`. StorySteps: `step` (1, 2, 3). ExperienceShowcase: `stage` (1 to 5), and the title types when it comes on screen.
- ImageStack: all three layers show the picture at full opacity on a cream backplate; layer offsets follow Figma.
- StorySteps: statement and card type sizes and card padding follow Figma.
- Code-only additions, not Figma properties: `scrollStages` on PracticeStack and ChallengeNarrative (`false` holds one stage); the shared hook `src/hooks/useScrollStage.ts`.
- Pinned stages need ancestors without `overflow: hidden` or `overflow: auto`, which stop `position: sticky`.
- Gaps: the faint texture behind the PracticeStack background is not in the code; the shades #fff4e1 and #fffcf6 are not variables in Figma.
- Not run for this version: typecheck, tests, library build, Storybook build, accessibility scan.

## v0.15.1 (Expona drawer updated in Figma, node 5040:2963)
- Rail is 12px (was 6px in ExponaDrawer), with Figma's gradient stops. NavBar and MobileHeader use the same stops because Figma builds them from the drawer.
- ExponaTab outline now uses the exported Figma shape (rounded lower corners), with separate geometry for the compact tab. This replaces the approximated stroke noted under Batch 2.
- "Light (Red Accent)" is now identical to "Light" in Figma, so `lightAccent` renders like `light`. The prop value is kept so existing code still works. To confirm with design.
- The 4% image texture on the rail and outline is not reproduced.

## v0.15.2 (fixes requested after Figma updates)
- CaseStudyCard (node 22775:20698): story link and "Key impacts" now share a bottom line (32px up, 40px in on desktop; 12px inset on mobile). The cut corner is removed to match Figma. The large homepage card is unchanged.
- DecisionPoint (node 26111:4207): the second headline line is now brand red. This replaces the cream-mist note above. The LinkedIn link is still cream in Figma and hard to see.
- Badge event invite (node 5159:25021): button is 191x35 with 10px cuts at top left and bottom right.

## v0.15.3 (case study expanded state, node 948:11415)
- "View True Story" sits in the bottom right corner of the open card (24px in), on both card sizes from 700px up. With three impacts, the second one runs down the right column.
- Not changed: Figma "Case Study Card / Mobile" Pressed shows three headline figures and no story link; the code shows the What / How / Why text there.

## v0.15.4 (teaser card node 26125:5990, job list node 23254:6816)
- CaseStudyTeaserCard: Figma quote mark, ribbon with folds, background art, spacing and white quote text. The card has no fill, so it needs a dark surface behind it. Faded is 10% opacity as in Variant2.
- JobListingCard: hover button has cut corners and a matching 4px peach shadow; tags use a 0.5px grey border, peach shadow and 14px text; hover background art added. The compact Apply button is 142x48 with the same two cut corners.
- Both backgrounds are videos in Figma. The package holds one still of each (src/assets/*.jpg). Pass a video as `image` on the teaser card for motion.

## v0.15.5 (enterprise readiness, node 26008:16594, and button shapes)
- ReadinessCard: Figma's detached 4px shadow strip (follows the cut on the last card), content sits 68px from top and bottom, desktop body clamps to two lines as in Figma, mobile uses a 16px corner cut, 14px number and 210px minimum height. Stories added for Middle and BottomRight.
- EnterpriseReadinessSection: headline wraps at 754px; mobile headline has -4% letter spacing.
- FooterBanner: the action now reuses Button styles (10px cuts, 16px label, peach hover shadow). The outline variant has the same cut shape. It was 8px / 14px before.
- Button shapes checked against Figma components. Plain rectangles in Figma stay plain (Key impacts, Expona Minimize, filter Clear all, tags and chips, pagination).
- To confirm with design: desktop readiness cards cut off long body text (first card in Figma). The large case study client label uses 8px cuts (Figma about 9x8); it is a label, so left as is.

## v0.15.6 (talent hub, node 26163:4258, and programs list image, node 22506:27081)
- TalentHubs (desktop, 900px and up): the table now sits on a #373742 card with 20px cuts at top left and bottom right and 40/24 padding. The status dot and the visible row dividers are gone, as in Figma (row lines are drawn in the card colour, 1px, so row height stays 65px). The header has the 0.6px #676775 line, "CITY" has 1.4px letter spacing, column subtitles are #e6e6ed. First column values are uppercase (green, cream, grey), the other columns are #c8c8c8. Description is #c8c8c8 and starts 51px under the headline. Headline stays on two lines from 1660px wide.
- Measured at 1730px wide: card x717 y297, 957 x 468; columns at 160, 427 and 694 inside the card; rows 65px; section height 969px. All equal to Figma. From 1400px the columns use Figma's proportions; between 900 and 1400px they size to their content with a 12px gap, and the text column can shrink to 360px so the table fits.
- ProgramsList (desktop): the image is 651 x 531 (Figma), placed at the right edge, with 20px cuts at top left and bottom right (it was the bottom right only, 24px, and its height followed the content). It keeps the 651:531 ratio when narrower. Mobile is unchanged.
- Mobile checked: no pixel changes in any of the 265 stories at 414px wide. At 1600px only Talent Hubs and Programs List changed.
- Not changed, to confirm with design:
  - Talent hub mobile (app-mobile, 26163:4257) differs from the code: Figma has a red "Hiring Ecosystem" eyebrow, 16px corner cuts, 1px #676775 lines between rows, #676775 subtitles and green badge colours #163e2b / #0fa958. The code has none of these.
  - Figma lays a 4% grain image over the whole Talent hub frame. Nothing in the code does this for any section.
  - Programs list: the Figma section has 210px top and bottom padding and 209px side padding (962px tall); the code uses 112px and 48px, so the section is 755px tall. The list rows are 504px wide in Figma and 528px in code.
