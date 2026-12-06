## Deliverable - Technical / Implementation Gap (US3)

**Project:** Gather - Social Marketplace Mobile Application

### 1. Recurring limitations carried over from the synthesis matrix

- **Trust is decisive in C2C, but current systems trade trust against reach or usability.** Social-graph marketplaces (Facebook Marketplace) offer reach yet weak local buyer protection and high scam/no-show risk; dedicated apps (OfferUp) add identity verification (TruYou) and ratings but are local-only with uneven liquidity; Carousell has strong search and seller ratings but thin coverage outside major cities.
- **Trust factors are documented but rarely implemented.** C2C trust literature consolidates important factors (seller reputation, reviews, pricing, profile photos, structural assurance, website quality) but remains thin on empirical work and offers few concrete implementation blueprints (C2C trust SLR, 2024; Hajli, 2015; Pavlou & Gefen, 2004).
- **Reputation and social cues are proven individually but not combined.** Reputation has causal monetary value (Resnick et al., 2006: ~8.1% higher willingness-to-pay; Pavlou & Gefen, 2004) and social constructs drive purchase intention (Hajli, 2015; Zhang & Benyoucef, 2016), yet these findings are seldom translated into a single, lightweight mobile social-marketplace implementation, especially for low-connectivity, non-metro contexts.

### 2. The specific technical / implementation gap

There is no accessible, trust-forward, mobile-first C2C social marketplace that integrates (a) **social discovery** - user profiles, comments, and in-app messaging - with (b) **structured, in-app trust signals** - seller verification, ratings/reviews, and visible reputation - while remaining usable on intermittent connectivity. Prior work documents trust factors and social features separately, and existing systems implement them partially and trade one for the other; none provides a concrete, integrated implementation blueprint for a community-scale market outside major metropolitan areas.

### 3. Evidence that the gap is defensible (multiple sources)

- **Reach-vs-safety trade-off:** Facebook Marketplace (reach, weak protection), OfferUp (verification, local-only), Carousell (ratings, metro-centric) - comparative system evidence.
- **Trust factors repeatedly identified but under-implemented:** C2C trust SLR (2024), Hajli (2015), Pavlou & Gefen (2004).
- **Value of reputation and social cues:** Resnick et al. (2006), Zhang & Benyoucef (2016).

The convergence of academic and system evidence supports a real, specific gap rather than a generic claim.

### 4. How Gather addresses the gap (design / scope / evaluation)

- **Design (integration):** Expo/React Native client plus Supabase (Auth, Postgres, Realtime, Storage, Row-Level Security) unifies social and transactional features in one codebase; profiles, comments, and messaging sit alongside ratings/reviews and seller verification.
- **Scope (MVP):** authentication, item listings with search/filter, saved items, in-app messaging, comments, seller profiles with ratings/reputation, and offline-first caching via React Query - bounded to what directly closes the gap.
- **Evaluation plan:** measure trust perceptions and purchase confidence, task completion for core flows (list, find, message, rate), System Usability Scale (SUS), listing response/no-show indicators, and offline-first behavior under degraded connectivity; compare against users' baseline use of Facebook Marketplace/Carousell.

### 5. Scope guard - claims intentionally excluded

- Not claiming to outperform eBay/Amazon-scale platforms or to add escrow/payment protection (out of MVP scope).
- Not claiming a novel trust algorithm; it applies established reputation/verification factors within an integrated design.
- Claims stay within the Philippine community-marketplace context defined by the synthesis.

**Acceptance criteria coverage:** [x] clear, defensible gap; [x] supported by multiple sources/comparative evidence; [x] project directly linked to the gap via design/scope/evaluation; [x] specific to the approved project context.
