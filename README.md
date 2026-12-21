# InfoBeans Design System

React + TypeScript components built from the [InfoBeans Figma design system](https://www.figma.com/design/3Rubw7fLqgMlHN6fCC8Ibt/InfoBeans-Website----Design-System). Figma is the source of truth.

**Status: v0.14.0.** See [docs/STATUS.md](docs/STATUS.md) for what is not built yet and known differences from Figma.

## Develop

Needs Node 22+.

```bash
npm ci            # install (also builds the library)
npm run dev       # Storybook at http://localhost:6006
npm test          # unit and interaction tests
npm run check     # typecheck, tests, library build, Storybook build
```

## Use in an app

```bash
npm install github:<your-org>/<this-repo>
```

```tsx
import '@infobeans/design-system/fonts.css';   // Lexend; skip if already loaded
import '@infobeans/design-system/styles.css';  // tokens, type classes, component styles
import { Button, TextField } from '@infobeans/design-system';

export function Signup() {
  return (
    <form>
      <TextField label="First Name" required />
      <Button type="submit" withIcon>Subscribe</Button>
    </form>
  );
}
```

Requires React 18 or later and a bundler that handles CSS imports.

## Components

| Component | Main props |
|---|---|
| `Button` | `variant` (primary, primaryLight, secondary, tertiary), `withIcon`, `iconOnly` |
| `TextField` | `label`, `size` (small, medium, large), `error` |
| `SearchInput` | native input props |
| `Checkbox` | `indeterminate` |
| `Switch` | `size` (large, small) |
| `Chip` | `variant` (default, cream), `size` (sm, md, lg) |
| `Tabs` | `items`, `value`, `onChange`, `size` |
| `Accordion` | `title`, `expanded`, `defaultExpanded`, `onExpandedChange` |
| `Pagination` | `page`, `pageCount`, `onPageChange` |
| `CardBase` | `shape` (square, rectangle) |
| `Icon` | `name`, `size` |
| `Logo` | `width` |
| `NavBar` | `items`, `activeItem`, `theme` (light, dark, darker), `onAskExpona` |
| `MobileHeader` | `theme` (light, dark), `onMenuClick`, `onAskExpona` |
| `ExponaTab` | `theme`, `compact` |
| `MenuLink` | `subtitle` |
| `NewsletterSignup` | `status` (default, error, subscribed), `onSubmit` |
| `PressCard` | `date`, `source`, `title`, `onVisit` |
| `QuestionCard` | `label`, `children` |
| `IndustrySolutionCard` | `title`, `tag`, `children` |
| `TeamMemberCard` | `name`, `title`, `photo`, `wowMoment`, `aimsTo`, `philosophy`, `social` |
| `TestimonialCard` | `eyebrow`, `heading`, `author`, `role`, children = quote |
| `ReadinessCard` | `number`, `title`, `body`, `variant` (topLeft, middle, bottomRight) |
| `JobListingCard` | `title`, `location`, `tags`, `variant` (default / compact), hover built in |
| `CtaCard` | `title`, children, `action` |
| `Badge` | `eyebrow`, `media`, `message`, `cta`, `meta`, `collapsed` |
| `SectionHeader` | `title`, `description`, `index`, `headingLevel` |
| `RoleCard` | `department`, `title`, `meta`, `experience`, `onApply` |
| `JobInfoList` | `items` (label, value) |
| `JobApplicationForm` | native form props (`onSubmit`), `privacyHref`, `submitLabel`, `layout` (stacked / columns) |
| `ContactHero` | `title`, `description`, `paths`, `jumpHref`, `onAsk` |
| `LocationsSection` | `title`, `locations` (name, details), `media`, `onSelect` |
| `CareersCtaBanner` | `title`, `ctaLabel`, `onCta`, `art` (filled / outline), `media` |
| `CultureHero` | `title`, `items`, `collage` (1, 2, 3) |
| `RoleSection` | `title`, children = `RoleCard`s |
| `ValuesSection` | `title`, `items` (title, description, index) |
| `JobList` | `groups` (department, jobs) |
| `FlipCard` | `front`, `back`, `label` |
| `JobDescription` | `sections` (heading, text, items) |
| `ShareLinks` | `onCopyLink`, `linkedinHref`, `facebookHref`, `xHref`, `label` |
| `JobDetail` | `info`, `overview`, `application`, `tab`, `onTabChange` |
| `QuestionsSection` | `title`, children = `QuestionCard`s |
| `EnterpriseReadinessSection` | `eyebrow`, `title`, `items` (number, title, body) |
| `IndustrySolutionsSection` | `eyebrow`, `title`, children = `IndustrySolutionCard`s |
| `LeadershipCard` | `title`, `name`, `role`, `portrait`, `linkHref`, `ctaLabel`, `onCta` |
| `ServiceHero` | `title`, `media`, `scrolled` |
| `ServicesSection` | `eyebrow`, `title`, children = `ServiceAccordion`s |
| `ServiceAccordion` | `title`, `tags`, `expanded`, `defaultExpanded`, `onExpandedChange` |
| `OfferingSteps` | `title`, `steps` (heading, lead, blocks, outcome, link), `step` |
| `ChallengeOutcome` | `items` (title, body), `step` |
| `CapabilitiesAccordion` | `items` (title, description, badge), `defaultOpen` |
| `PlatformPractices` | `title`, `items` (title, body) |
| `DarkListSection` | `title`, `items` |
| `CaseStudyCard` | `client`, `title`, `tags`, `image`, `impacts`, `storyHref`, `size` (default, large), `moreLabel` |
| `CaseStudyShowcase` | `title`, `categories` (label, study), `viewAllHref` |
| `StepIndicator` | `steps`, `step`, `onSelect` |
| `LargeTestimonial` | `author`, `company`, `logo`, children = quote |
| `LogoStrip` | `title`, `logos` |
| `CityPreview` | `name`, `image`, `expanded` |
| `TalentHubs` | `title`, `description`, `columns`, `hubs` (city, values, status) |
| `ShowcaseHero` | `title`, `tiles`, `featured` |
| `SiteMenu` | `sections`, `partners`, `wowHref`, `languages`, `language`, `onLanguageChange`, `onClose` |
| `MenuColumn` | `title`, `links` (label, href, subtitle) |
| `MenuAccordionRow` | `title`, `defaultOpen` |
| `PartnersStrip` | `title`, `partners` |
| `WowStoryCube` | `label`, `art`, link props |
| `WowBox` | `width`, `animated`, `caption`, `label` |
| `ExponaDrawer` | `theme` (light, lightAccent, dark, darker), `compact`, `onAskExpona` |
| `FullFooter` | `title`, `promptPlaceholder`, `onAsk`, `media`, `footer`, `banner` |
| `FooterBanner` | `title`, `action`, `members`, `wave` |
| `PrivacyConsentPanel` | `privacyHref`, `onAgree`, `onCancel`, children = wording |
| `CaseStudyTeaserCard` | `title`, `storyHref`, `image`, `quote`, `author`, `ribbon`, `faded` |
| `ExponaChatInput` | `theme`, `value`, `onChange`, `onSend`, `placeholder` |
| `ExponaChatResponse` | `theme`, children (dots while empty), `onCopy`, `onShare` |
| `ExponaChatQuestion` | `text`, `time`, `state` (sent, typing), `onSend` |
| `ExponaInputField` | `placeholder`, `defaultValue`, `onSend` |
| `ExponaHeader` | `type` (expona, website), `onMinimize`, `onMenuClick` |
| `ExponaBottomSection` | `intro`, `hint`, `onStart` |
| `ExponaFloatingButton` | `expanded`, `label` |
| `ExponaTypingDots` | `label` |
| `ExponaLogo` | `mode`, `poweredBy`, `wordmark` |
| `PromptTypewriter` | `prompts`, `size`, `onSelect` |
| `SuggestedPrompt` | button props |
| `LanguageSwitcher` | `languages`, `value`, `onChange` |
| `BottomDrawer` | `label`, button props |
| `Blinker` | `active` |
| `StoryContent` | `title`, `quote`, children |
| `StoryCard` | `title`, `name`, `photo`, `size` (large, small, wide) |
| `StoryPhoto` | `size` (hero, mobile), children |
| `StoryBackdrop` | `texture`, children |
| `StoryRail` | `stories`, `active`, `lines`, `onSelect` |
| `StoryProgress` | `step`, `steps` |
| `NameBlock` | `name`, `designation` |
| `NextStory` | `name`, `label`, `href` |
| `Sparkle` | `size`, `twinkle` |
| `BlogFeature`, `FeaturedBlogs` | `title`, `summary`, `image`, `tags`, `layout`; `items` |
| `ArticleList` | `items`, `categories`, `query`, `page`, `pageCount` and their change handlers |
| `ArticleRow` | `category`, `title`, `image`, `where`, `when` |
| `ArticleHero` | `title`, `image`, `backHref` |
| `ArticleBody` | children |
| `AuthorByline` | `author`, `date`, `readTime`, `photo`, `share` |
| `ProjectFilterBar` | `count`, `groups`, `selected`, `onChange`, `query` |
| `FilterDrawer` | `groups`, `selected`, `onChange`, `onClose`, `resultCount` |
| `StoryRow` | `category`, `title`, `tags`, `inactive` |
| `ProgramHero` | `title`, `accent`, children, `action`, `image` |
| `SplitFeature` | `title`, `accent`, children, `action`, `media` |
| `ImageStack` | children |
| `StatPanel` | `statement`, `stats` |
| `MetricRows` | `items`, `defaultActive` |
| `StorySteps` | `statement`, `action`, `steps` |
| `ProgramNotes` | `title`, `accent`, `contact`, `notes` |
| `ProgramsList` | `items`, `image` |
| `VideoShowcase` | `title`, `description`, children |
| `FoundationForm` | `options`, `logo`, `onSubmit` |
| `PracticeStack` | `practices`, `defaultStage` |
| `ConfidenceAccordion` | `items`, `defaultExpanded` |
| `TypewriterHeadline` | `text`, `speed`, `characters` |
| `ExperienceShowcase` | `intro`, `items` |
| `FindingCard` | `title`, `points`, `outcome`, `pointsTitle`, `outcomeTitle` |
| `ResearchSequence` | `title`, `lead`, `accent`, `findings` |
| `ChallengeNarrative` | `parts`, `defaultFocus` |
| `DecisionPoint` | `title`, `subtitle`, `description`, `action`, `person`, `portrait`, `hint` |
| `KeyFeatures` | `eyebrow`, `title`, `features`, `action` |
| `StagesTimeline` | `title`, `lead`, `accent`, `stages` |
| `MetricRow` | `label`, `value` |
| `BenefitsCardPair` | `summary`, `title`, `description`, `metrics` |
| `ProductBenefits` | `eyebrow`, `title`, `cards` |
| `Ticker` | `items` |
| `ProductIntroBanner` | `logo`, `highlight`, `headline`, `action` |
| `Footer` | `groups`, `newsletter`, `social`, `legalLinks`, `copyright` |

Full props and live examples are in Storybook.

## Tokens

`src/tokens/`: `primitives.css` → `semantic.css` → `components.css`, plus `typography.css` (one `.type-*` class per Figma text style). Use semantic tokens in new styles; fall back to primitives only where Figma has no semantic token. `tokens.json` feeds the Foundations stories, so update it together with the CSS.

## Contributing

One folder per component: `Name.tsx`, `Name.module.css`, `Name.stories.tsx`. Add tests to `src/components/components.test.tsx`. Don't add variants or values that are not in Figma without recording it in `docs/STATUS.md`. The `data-force` attribute exists only so stories can show hover, pressed and focus states.

## Publishing to npm later

Remove `"private": true`, set the version and run `npm publish`.

`docs/FIGMA_COMPONENT_MAP.md` lists every Figma component and the code component that covers it.
