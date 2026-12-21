# Figma coverage by page

Counts are top-level components and component sets on each page, read from the Figma file. "Built" means a React component exists in this repo; it does not mean every variant is covered (see STATUS.md).

| Figma page | Components | Built |
|---|---|---|
| Website Components | 22 | All items have a component. See STATUS.md, v0.10.0 |
| Home Page components | 15 | All items have a component or a prop on one. See STATUS.md, v0.10.0 |
| Career and contact us page | 20 | All items have a component. ContactHero (Main, Hero mobile), LocationsSection, CareersCtaBanner, CultureHero (Hero collages, mobile culture frame), RoleSection (Filter selection), ValuesSection, JobList (row list, job-list-mobile), JobDetail + JobDescription + ShareLinks + JobInfoList (Job Container, Sidebar, Job Body), JobApplicationForm, FlipCard (cards), SectionHeader, PressCard, JobListingCard, RoleCard. Gaps are listed in STATUS.md |
| Blog | 8 | All have a component (BlogFeature, FeaturedBlogs, ArticleList, ArticleRow, ArticleHero, ArticleBody, AuthorByline, StoryRow) |
| Expona Component | 28 | All web items have a component. Not built on purpose: the iOS status bar and keyboard (drawn by the phone). See STATUS.md, v0.11.0 |
| WOW Story Page | 15 | All have a component (WOW box is WowBox). Photos and textures are passed in by the app |
| Infobeans foundation components | 13 | All have a component. Card with CTA and Team member card are CtaCard and TeamMemberCard |
| Enterprise readiness | 2 | Both built (PracticeStack, ConfidenceAccordion) |
| Case Study | 6 | all 6 |
| Product page components | 10 | 9; Banner Logo artwork is passed in |
| Services page components | 51 | All 51 have a component or a slot: logo art and video placeholders are passed in by the app. See STATUS.md, v0.9.0, for differences |
| True stories page components | 7 | All have a component. Template / Testimonial is LargeTestimonial; Project Search is ProjectFilterBar with StoryRow and Pagination |

Roughly 197 top-level items in total; 132 React components built. Style Guides, cover and Design System pages hold no components.

Item by item: see FIGMA_COMPONENT_MAP.md (194 of 197 have a component; 3 are not built on purpose).
