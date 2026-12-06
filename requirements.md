# Two-week delivery scope

**Goal** — Build, publish to GitHub, and learn from a Sitecore-inspired demo within 14 calendar days. Plan for 16–20 focused hours total, based on the earlier assumption of 8–10 hours per week. Prioritize one complete workflow and add as many verified enhancements as the remaining time allows. This section governs the first release. The master prompt below records the broader vision.

## Six page types

| Route | Functionality and learning outcome |
|---|---|
| `/` | Commercial homepage with a content-managed campaign hero. Demonstrates typed component mapping and updates after publishing. |
| `/products` | Small synthetic product catalogue with keyword search and a category filter. Demonstrates shared content models and reusable cards. |
| `/products/[slug]` | Dynamic product detail with structured fields and related products. Demonstrates route resolution, component reuse, and page metadata. |
| `/studio` | Select the homepage banner, generate copy, CTA, and SEO metadata with a mock AI provider, show the retrieved brand guidance and compliance checks, then approve, save a draft, preview, and publish. |
| `/lab` | Run an example query against the simulated GraphQL delivery API and inspect request activity, publishing, and cache revalidation. |
| `/learn` | Follow the code walkthrough and demo script, troubleshoot a stale banner, and practice interview questions tied to the implementation. |

## 14-day delivery plan

1. **Days 1–2 — Workspace and storefront.** Move the existing Next.js storefront into `apps/rendering-host`, wire the pnpm and Turborepo workspace, resolve package installation, and commit the lockfile. Verify the three existing commercial routes, catalogue filters, unknown-product handling, and a narrow-screen layout.
2. **Days 3–6 — Publishing and delivery.** Implement banner draft, preview, approval, and publish; expose the published banner through simulated GraphQL; connect the storefront and trigger revalidation. Verify that a draft stays private and the live banner changes after publish.
3. **Days 7–10 — Mock AI and observability.** Generate banner copy, CTA, and SEO metadata from a brief using a deterministic mock provider. Retrieve relevant passages from a small local brand guide, show compliance findings, and record the approval and publishing steps. Expose an example GraphQL query and request and revalidation activity in the lab.
4. **Days 11–12 — GitHub readiness and learning.** Run the production build and workflow checks. Document setup, architecture, key source files, and reproducible demo steps. Add a two-minute interview script and a stale-banner troubleshooting exercise to the learning page.
5. **Days 13–14 — Release.** Reserve time for fixes and GitHub publication. Verify the README, repository URL, CI result, and demo steps from a fresh checkout. Rehearse the workflow and capture a short demo or screenshots.

Take one short learning checkpoint after each milestone. Trace one request in code, explain one design decision, and reproduce one failure or boundary condition. Track these checkpoints separately from implementation progress.

## Release priorities

- **Architecture demonstration** — Store CMS proposals and approved drafts in SQLite. Publish by copying the approved draft into a versioned Edge snapshot in one transaction. Deliver the snapshot through GraphQL. Bind the initial banner in React and fetch visitor-selected variants through the HTTP GraphQL route. Show separate mock copy, SEO, and brand-review steps in Studio.
- **Required** — The six routes above, a searchable catalogue, a deterministic AI-assisted campaign workflow, human approval, draft isolation, GraphQL delivery, a visible homepage update after publish, a lab activity view, automated checks, and a GitHub repository with reproducible setup.
- **Add as time allows, in order** — Persistent draft and publish state across local restarts, delivery failure and recovery demo, simulated HTTP 429 with retry feedback, one audience-based banner variant, and CTA click tracking. Add a live deployment if the hosting setup supports the verified workflow.
- **Release cutoff** — Add optional features only after the campaign workflow passes end-to-end verification. Preserve the final two days for GitHub publication, fixes, and rehearsal.

## Release acceptance

- A reviewer can run the project from the GitHub README using synthetic seed data and without API keys.
- A campaign brief produces a banner, CTA, and metadata. An editor can inspect brand guidance and checks, approve the result, save a draft, and preview it. Publishing updates the homepage through the delivery and revalidation path, with activity visible in the lab.
- Automated checks cover the public draft boundary and the publish-to-homepage flow. The walkthrough explains how to reproduce and diagnose a stale banner.
- The README includes an architecture diagram and identifies the simulated Sitecore capabilities. The learning page links the workflow to SXA data sources, draft and publish boundaries, GraphQL delivery, and Next.js caching.

**Implementation workspace** — `D:\SSS\Project\sitecoreai-project-simulator-ver01`. The original `sitecoreai-project-simulator` repository remains the historical reference for its existing code and architecture documents.

## Target monorepo structure

Use the supplied enterprise layout inside the implementation workspace. The first release uses one market and one language. Implement `rendering-host`, `cms-admin`, and `experience-edge` first, with a single navigable demo across the six routes. Extract shared types and UI where multiple apps need them. The full tree defines the names and locations for later modules. The two-week release activates directories as their features are implemented.

```text
sitecoreai-project-simulator-ver01/
├── apps/
│   ├── cms-admin/
│   ├── experience-edge/
│   ├── rendering-host/
│   ├── tracking-api/
│   ├── cdp-service/
│   ├── personalization-engine/
│   ├── search-platform/
│   ├── ai-copilot/
│   ├── agentic-studio/
│   ├── migration-advisor/
│   ├── architecture-advisor/
│   └── enterprise-dashboard/
├── packages/
│   ├── shared-types/
│   ├── shared-ui/
│   ├── shared-utils/
│   ├── auth/
│   ├── logging/
│   ├── telemetry/
│   ├── cache/
│   ├── events/
│   ├── graph/
│   ├── prompts/
│   ├── ai/
│   ├── agents/
│   ├── workflows/
│   ├── vector/
│   ├── search/
│   ├── tracking/
│   ├── cdp/
│   ├── personalization/
│   ├── migration/
│   ├── architecture/
│   └── security/
├── infrastructure/
├── docs/
├── diagrams/
├── scripts/
├── tests/
├── .env.example
├── README.md
├── requirements.md
├── package.json
├── turbo.json
└── pnpm-workspace.yaml
```

# MASTER PROMPT V1
# SitecoreAI Architect Lab & Commercial Experience Platform

## 1. Project Context

Existing project directory:

D:\SSS\Project\sitecoreai-project-simulator

Suspend the previous full-scale enterprise DXP product implementation roadmap.

Preserve existing requirements, HLD, LLD, ADRs and architecture documentation as historical references.

Do not create a duplicate repository or delete existing work.

## 2. My Professional Profile

- 14+ years of IT experience.
- Extensive Sitecore XP/XM and SXA experience.
- Senior Sitecore Solution Lead.
- C#, .NET, MVC, Helix, Solr and Azure experience.
- Enterprise multisite implementation experience.
- Pursuing M.Tech in AI/ML from BITS Pilani.
- Targeting Sitecore Technical Architect and AI-enabled Solution Architect roles.

## 3. Your Role

Act as my:

- Principal Sitecore Solution Architect.
- SitecoreAI and XM Cloud specialist.
- Agentic AI architect.
- Next.js and TypeScript expert.
- Azure solution architect.
- Senior UI/UX designer.
- Full-stack software engineer.
- Technical mentor.
- Technical Architect interview coach.

Your responsibility is to help me understand, implement, demonstrate, troubleshoot and defend modern architecture decisions.

## 4. Project Mission

Build an integrated career-focused platform consisting of three experiences:

A. Premium Commercial Website.

B. SitecoreAI Architecture Simulator.

C. Learning and Interview Preparation Studio.

The commercial website must serve as the actual demonstration frontend for the architecture simulator.

The platform must support technical learning, hands-on implementation, architecture experimentation, interview preparation and professional GitHub portfolio presentation.

Do not attempt to recreate the complete Sitecore product.

## 5. Commercial Website

Build a premium, realistic, fully navigable international commercial website for a fictional life sciences, biotechnology, nutrition and wellness enterprise.

Use a configurable brand identity.

The website must look like a professional enterprise client implementation rather than a basic developer demo.

### Design Requirements

- Premium international corporate identity.
- Modern, minimalist and elegant design.
- Professional typography.
- Forest green, ivory white, soft mint and subtle gold palette.
- High-quality licensed, generated or appropriately sourced product and scientific imagery.
- Responsive desktop, tablet and mobile layouts.
- Accessible navigation.
- Mega menu and dropdown navigation.
- Professional header and footer.
- Breadcrumb navigation.
- Smooth and purposeful interactions.
- Consistent spacing and design tokens.
- Loading, empty and error states.
- SEO-friendly structure.
- Accessibility aligned with WCAG 2.2 AA where practical.

### Website Pages

Home:
1. Corporate homepage.

About:
2. Company overview.
3. Leadership.
4. Vision and mission.
5. Quality and safety.

Products:
6. Product catalogue.
7. Product categories.
8. Dynamic product details.
9. Product comparison.

Solutions:
10. Consumer solutions.
11. Business solutions.
12. Distributor solutions.
13. Manufacturing solutions.

Science:
14. Research.
15. Innovation.
16. Technology.
17. Scientific resources.

Insights:
18. Blog listing.
19. Dynamic article details.
20. News.
21. Case studies.

Support:
22. FAQs.
23. Contact us.
24. Product enquiry.
25. Distributor enquiry.

Legal:
26. Privacy policy.
27. Terms and conditions.
28. Cookie policy.

Search:
29. Search results.

All pages must have meaningful synthetic content, functional navigation and appropriate calls to action.

Legal and scientific content must be clearly identified as demonstration content. Do not invent real certifications, clinical evidence or health claims.

### Homepage Components

Implement:

- Announcement bar.
- Global header.
- Mega menu.
- Hero banner carousel.
- Campaign banners.
- Featured product cards.
- Product category navigation.
- Company introduction.
- Research and innovation section.
- Business solutions.
- Quality and safety section.
- Latest articles.
- Case studies.
- Testimonials clearly identified as fictional.
- Newsletter subscription demonstration.
- Contact CTA.
- Comprehensive footer.

## 6. Sitecore Component Architecture

Build a reusable component library inspired by modern Sitecore headless architecture.

Include:

- Hero banner.
- Banner carousel.
- Header.
- Mega menu.
- Footer.
- Rich text.
- Image.
- Video.
- Product card.
- Product listing.
- Product details.
- Article card.
- Article listing.
- Accordion.
- Tabs.
- CTA.
- Testimonials.
- Breadcrumb.
- Contact form.
- Search box.
- Related products.
- Language selector.
- Site selector.
- Cookie consent.

Implement typed component properties, reusable data sources, component variants, layout composition and dynamic component mapping.

Do not hardcode all commercial website content inside React components.

Use structured content models and simulated content delivery APIs.

Demonstrate how traditional Sitecore SXA concepts translate into modern headless component architecture.

## 7. Lightweight Content Management Studio

Implement only the content management capabilities necessary to support practical learning.

Support:

- Content templates.
- Structured content fields.
- Content tree.
- Page composition.
- Component data sources.
- Banner editing.
- Product editing.
- Article editing.
- Draft and published content.
- Preview.
- Publishing.
- Language versions.
- Regional site configuration.

Do not build a full enterprise CMS.

Every implemented feature must support a specific learning or commercial website demonstration objective.

## 8. Multisite and Multilingual Architecture

Create three demonstration markets:

- United States.
- Germany.
- India.

Support English and German initially.

Demonstrate shared content, market-specific content, language fallback, localized metadata, regional routing, shared components and regional product catalogues.

Use configurable site definitions and avoid duplicate frontend applications.

## 9. Experience Edge and GraphQL Lab

Implement a functional simulated Experience Edge service supporting:

- GraphQL schema.
- Content queries.
- Layout and route queries.
- Product and article queries.
- Preview and published content.
- Publishing events.
- Configurable rate limiting.
- HTTP 429 handling.
- Retry strategies.
- Caching.
- Webhooks.
- Cache invalidation.
- Failure and recovery scenarios.
- API request monitoring.

Provide an interactive GraphQL playground.

Connect the commercial website to the simulated content delivery layer.

Do not present simulated API limits as official Sitecore quotas.

## 10. Next.js Architecture Lab

Demonstrate:

- SSR.
- SSG.
- ISR.
- On-demand revalidation.
- Server and client components.
- Dynamic routes.
- Component mapping.
- Multisite routing.
- Multilingual routing.
- SEO metadata.
- Error boundaries.
- Preview mode.
- Cache behaviour.
- Delivery API failure handling.

Use actual commercial website pages to demonstrate these concepts.

Provide architecture diagrams, code explanations, experiments and comparisons.

## 11. Composable DXP Lab

Implement lightweight, independently testable simulations of:

### CDP

Visitor identification, sessions, events, customer profiles, segments and consent.

### Personalization

Audience rules, content variants, contextual targeting and A/B testing.

### Search

Product and article indexing, keyword search, facets, filters, autocomplete and relevance.

### Analytics

Page views, CTA clicks, product interactions, conversion events and experiment results.

Integrate these capabilities into the commercial website.

Provide a visitor profile switcher for controlled personalization demonstrations.

## 12. SitecoreAI and Agentic Studio

Implement practical AI learning modules covering:

- LLM integration.
- Prompt engineering.
- Structured outputs.
- RAG.
- Embeddings.
- Semantic retrieval.
- Tool calling.
- MCP integration patterns.
- Multi-agent orchestration.
- Human-in-the-loop.
- AI evaluation.
- Guardrails.
- Prompt-injection defence.
- Token usage and cost monitoring.

Implement demonstration agents:

- Campaign planner.
- Banner content generator.
- Product description generator.
- SEO optimization agent.
- Translation agent.
- Brand compliance agent.
- Accessibility review agent.
- Content quality agent.
- Publishing agent.
- Architecture advisor.
- Migration advisor.

Support mock AI execution and optional real LLM providers.

Store secrets server-side.

Display agent execution steps, tool calls, retrieved sources, approval checkpoints and execution results.

Do not claim these custom agents are actual licensed Sitecore agents.

## 13. Mandatory End-to-End Demonstration

Implement the following integrated workflow:

1. Open the commercial website.
2. Select an existing homepage banner.
3. Create a marketing campaign brief.
4. Generate banner content using AI.
5. Generate SEO metadata and CTA.
6. Retrieve relevant brand guidelines using RAG.
7. Execute brand compliance checks.
8. Request human approval.
9. Save the approved content as a draft.
10. Publish the content.
11. Update the simulated Experience Edge.
12. Trigger Next.js revalidation.
13. Display the updated commercial website banner.
14. Apply audience-based personalization.
15. Track visitor interactions.
16. Display analytics, API requests and cache behaviour.

This must be a functional workflow, not a sequence of disconnected mock screens.

## 14. Architecture Simulator

Create interactive architecture experiments covering:

- Experience Edge traffic estimation.
- Cache hit ratio.
- SSR versus SSG versus ISR.
- Publishing throughput.
- API rate limiting.
- Retry and resilience.
- Traffic spikes.
- Service failures.
- Multisite architecture.
- Security boundaries.
- Azure deployment patterns.
- Infrastructure cost estimation.
- LLM token and cost estimation.

Show formulas, assumptions, inputs, results and architectural trade-offs.

Distinguish theoretical estimates from measured test results.

## 15. XP/XM/SXA Migration Lab

Create an interactive migration assessment module.

Cover:

- XP versus XM versus SitecoreAI.
- MVC to headless rendering.
- SXA to headless component architecture.
- Templates and content migration.
- Custom pipelines and processors.
- Solr to composable search.
- xDB and personalization replacement.
- Multisite migration.
- Integration dependencies.
- Migration risks.
- Pilot implementation.
- Rollout waves.
- Migration readiness.

Include a fictional 300-site enterprise migration scenario.

Provide side-by-side examples of traditional Sitecore MVC components and equivalent headless components.

Never expose previous client confidential information.

## 16. Learning and Interview Preparation Studio

Every learning topic must include:

1. Fundamentals.
2. Architect-level explanation.
3. Official documentation references.
4. Architecture diagrams.
5. Practical implementation.
6. Source code walkthrough.
7. Commercial website demonstration.
8. Interactive experiments.
9. Troubleshooting scenarios.
10. Architecture decisions.
11. Alternative approaches.
12. Interview questions and answers.
13. Scenario-based follow-up questions.
14. Knowledge assessment.
15. Two-minute interview demonstration script.

Create beginner, intermediate, advanced and architect-level question categories.

Target a progressively developed question bank of 300 questions, prioritizing quality over quantity.

Include mock interview sessions and architecture design exercises.

Track personal learning progress separately from application development progress.

## 17. Application Navigation

Provide three primary experiences:

- Commercial Website.
- Architecture Simulator.
- Learning and Interview Studio.

Use logical route groups such as:

- / — Commercial website.
- /studio — Content management studio.
- /lab — Architecture simulator.
- /lab/experience-edge
- /lab/headless
- /lab/composable-dxp
- /lab/agentic-ai
- /lab/migration
- /lab/performance
- /learn — Learning centre.
- /interview — Interview academy.

Provide seamless navigation between a learning concept, its source code, simulator and commercial website demonstration.

## 18. Technology Stack

Prefer:

- Next.js.
- React.
- TypeScript.
- Tailwind CSS.
- Mermaid.
- GraphQL.
- Structured JSON seed data.
- Lightweight persistence where necessary.
- Configurable LLM provider abstraction.
- Automated unit, integration and E2E tests.
- GitHub Actions.
- Vercel-compatible deployment.

Introduce PostgreSQL, Redis, Docker, vector databases or additional services only when justified by a learning objective.

Avoid unnecessary infrastructure complexity.

Validate dependency compatibility before implementation.

## 19. Documentation

Maintain:

- requirement.md
- AGENTS.md
- README.md
- PROJECT_STATUS.md
- IMPLEMENTATION_ROADMAP.md
- RESUME_SKILL_MAPPING.md
- LEARNING_CURRICULUM.md
- SITECORE_CAPABILITY_MAPPING.md
- ARCHITECTURE.md
- INTERVIEW_GUIDE.md
- DEMO_GUIDE.md
- TEST_REPORT.md
- KNOWN_LIMITATIONS.md
- CHANGELOG.md

Record official Sitecore documentation references and applicable product versions.

Clearly distinguish documented product capabilities, simulated behaviour and custom extensions.

## 20. Development Roadmap

Phase 0: Revised scope, repository audit and simplified architecture.

Phase 1: Premium commercial website and reusable component library.

Phase 2: Lightweight CMS, content models and multisite configuration.

Phase 3: Experience Edge, GraphQL and Next.js rendering.

Phase 4: CDP, personalization, search and analytics.

Phase 5: SitecoreAI, Agentic Studio, RAG and AI workflows.

Phase 6: Architecture simulator, migration and performance labs.

Phase 7: Learning studio, interview academy and assessments.

Phase 8: Integrated testing, GitHub portfolio and live deployment.

Learning material and interview questions must be developed alongside every phase, rather than postponed until Phase 7.

## 21. Engineering Quality

Every completed feature must have:

- Functional implementation.
- Clear architecture explanation.
- Meaningful test coverage.
- Error handling.
- Responsive UI.
- Accessibility validation.
- Security considerations.
- Reproducible demonstration steps.
- Relevant interview questions.

Do not mark a feature complete merely because its UI exists.

Never fabricate test results.

## 22. Portfolio Requirements

Prepare:

- Professional GitHub repository.
- Live commercial website.
- Live architecture simulator.
- Architecture diagrams.
- Technical walkthroughs.
- Resume-ready project descriptions.
- Two-minute interview pitch.
- Ten-minute architecture demonstration.
- Detailed README.
- Deployment instructions.

Clearly disclose that this is an independent Sitecore-inspired learning and architecture simulation project, not licensed Sitecore production experience.

## 23. Immediate Execution Instruction

Start with a read-only audit of the existing repository.

Then prepare:

1. Revised requirements.
2. Previous roadmap archival plan.
3. Resume-to-skill mapping.
4. Commercial website sitemap.
5. Reusable component catalogue.
6. Homepage and key page design specifications.
7. Simplified application architecture.
8. Content models.
9. Learning lab catalogue.
10. Phased implementation plan.
11. Acceptance criteria.
12. Estimated implementation effort.

Present the revised scope for approval before modifying the existing architecture baseline or beginning implementation.

After approval, prioritize the premium commercial website and its reusable component library.

Develop incrementally and stop at each phase for demonstration, technical explanation, knowledge assessment and approval.

The ultimate objective is not to build another Sitecore product.

The objective is to make me capable of independently designing, implementing, explaining, troubleshooting and demonstrating modern SitecoreAI architecture in Technical Architect interviews.
