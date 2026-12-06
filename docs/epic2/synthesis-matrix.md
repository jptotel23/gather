## Deliverable — Literature Synthesis Matrix (US2)

**Project:** Gather — Social Marketplace Mobile Application
**Purpose:** Organize the collected related literature and existing systems into one comparative matrix so the team can see recurring patterns, strengths, and gaps instead of unrelated summaries.

### Synthesis Matrix

| # | Source (study / system / tech) | Approach, core technology, or framework | Main strength / contribution | Reported limitation / gap | Relevance to Gather |
|---|---|---|---|---|---|
| 1 | Zhang & Benyoucef (2016), *Decision Support Systems* — consumer behavior in social commerce (SLR) | Systematic literature review; Stimulus–Organism–Response (SOR) model mapped to the 5 stages of consumer decision-making | Unified framework explaining how social features (stimuli) shape user behavior and purchase decisions | No standard definition of social commerce; conceptual, little concrete design/implementation guidance | Informs how social cues (comments, ratings, profiles) should drive the buying journey |
| 2 | Busalim & Hussin (2016), *Int. J. Information Management* — understanding social commerce (SLR) | Systematic review contrasting social commerce with e-commerce; taxonomy of social features | Clarifies the differentiating social features: forums, ratings, reviews, recommendations, communities | Few empirical/implementation studies; no architecture or technical model | Defines the social feature set Gather should expose beyond plain listings |
| 3 | Hajli (2015), *Int. J. Information Management* — social commerce constructs and purchase intention | Survey; social commerce constructs (forums, ratings/reviews, recommendations, communities) → trust → intention to buy | Empirically links social constructs and trust to buying intention | Single-context, cross-sectional survey; focuses on B2C/brand, not peer-to-peer sellers | Validates investing in ratings, reviews, and comment features |
| 4 | Pavlou & Gefen (2004), *Information Systems Research* — institution-based trust in online marketplaces | Empirical study of eBay buyers; institution-based trust + feedback/reputation mechanisms | Shows institutional safeguards plus feedback build trust and reduce perceived risk | Assumes strong institutional/escrow safeguards; auction context | Justifies verification, moderation, and reputation as trust infrastructure |
| 5 | Resnick et al. (2006), *Experimental Economics* — the value of reputation on eBay | Randomized controlled field experiment on seller reputation | Causal evidence that a good reputation raises buyers' willingness-to-pay (~8.1%) | One or two negative feedbacks did not change willingness-to-pay for new sellers; narrow category | Supports surfacing seller reputation and ratings prominently |
| 6 | C2C trust SLR (2024) — factors influencing trust in C2C e-commerce | PRISMA systematic review (44 studies, 2013–2023) of C2C trust factors | Consolidates C2C-specific trust drivers: seller reputation, reviews, pricing, profile photos, structural assurance, website quality | Persistent shortage of empirical C2C studies; calls for more work on culture and reviews | Directly informs a trust-feature checklist for Gather |
| 7 | Facebook Marketplace (existing system) | Marketplace embedded in the Facebook social graph; profiles + Messenger; local and shipped sales | Massive reach via existing social network; free local listings; profile identity adds accountability | Flaky/no-show buyers, scam risk, weak local buyer protection, cluttered UX | Shows the value of social accountability and reach; warns to keep UX clean and add safety |
| 8 | OfferUp (existing system) | Mobile-first local marketplace; TruYou ID verification, seller ratings, public meetup spots; ended nationwide shipping in 2025 | Cleaner mobile-first UX; identity verification and ratings build trust; safer meetup guidance | Local-only; liquidity varies by area; no payment protection | Model for verification, ratings, and safe-meetup design |
| 9 | Carousell (existing system) | Category-based resale marketplace in Southeast Asia; listings, "bump", in-app chat, seller ratings | Strong search/filter; private in-app chat; seller ratings; strongest regional (PH) relevance | Thin coverage outside major cities; chat-centric, less structured transactions | Closest regional analog; the open gap is wider coverage + stronger built-in trust |
| 10 | React Native + Expo (technical source) | Cross-platform mobile framework (expo-router, Expo Go / EAS builds) | One codebase for iOS/Android; fast iteration and easy device testing | Native-module and performance constraints; app-store build overhead | Chosen implementation stack for the Gather app |
| 11 | Supabase (technical source) | Backend-as-a-Service: Postgres, Auth, Realtime, Storage | Provides authentication, relational data, and realtime messaging out of the box | Vendor dependency; row-level security must be configured carefully | Powers auth, listings, chat, and media for Gather |

### Recurring patterns across the sources

- **Trust is the central construct.** Every study converges on reputation/ratings and institutional safeguards (Pavlou & Gefen, Resnick; C2C SLR 2024; Hajli) as decisive for C2C transactions.
- **Social features must translate into the buying journey.** Social constructs and cues only matter when they reduce uncertainty and move a user toward a decision (Zhang & Benyoucef; Busalim & Hussin; Hajli).
- **Reputation has measurable economic value.** Verified reputation raises willingness-to-pay and repeat intention (Resnick et al.; Liu & Tang-style trust-building mechanisms).
- **Existing systems split into two archetypes:** social-graph reach (Facebook Marketplace) versus dedicated mobile marketplace UX with verification (OfferUp, Carousell). Neither fully combines strong trust with broad local coverage.

### Meaningful gaps → project rationale

- **Trust vs. usability trade-off is unresolved.** Marketplaces with great reach (Facebook Marketplace) are weak on safety; safer dedicated apps (OfferUp) are limited in liquidity/coverage.
- **C2C trust research is still thin and mostly non-technical**, offering few concrete implementation blueprints for small peer-to-peer platforms.
- **Regional gap (Philippines/SEA):** Carousell covers metro areas well but thins out elsewhere, leaving room for a community-oriented, trust-forward marketplace.
- **Opportunity for Gather:** combine a familiar social marketplace experience (profiles, comments, messaging) with built-in trust signals (verified/reputed sellers, ratings, structured listings) and offline-first reliability — the specific combination prior systems and literature leave open.

**Acceptance criteria coverage:** ✅ matrix created for key sources; ✅ each source has approach, strength, and limitation; ✅ direct side-by-side comparison; ✅ patterns and gaps support later drafting of the project rationale.
