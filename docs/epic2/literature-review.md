## Deliverable - Relevant Literature and Existing Systems (US1)

**Project:** Gather - Social Marketplace Mobile Application
**Domain:** Consumer-to-consumer (C2C) social commerce / online marketplace platforms, with a focus on trust, reputation, and mobile usability in community/local resale.

### Search strategy

- **Keywords:** social commerce; C2C marketplace; social marketplace; online marketplace trust; seller reputation; consumer-to-consumer e-commerce; mobile marketplace application; second-hand marketplace Philippines.
- **Databases/engines:** Google Scholar, IEEE Xplore, ACM Digital Library, ScienceDirect, Scopus/Web of Science; plus industry sources for existing platforms.
- **Selection criteria:** peer-reviewed and directly related to C2C/social commerce or marketplace trust; recent (2020-present) or influential/classic; existing systems with documented features/limitations relevant to the domain.
- **Result:** 8 academic sources (influential classics + recent studies) and 3 existing systems, plus 2 technical sources used in the build.

### A. Relevant academic literature

1. **Zhang, K. Z. K., & Benyoucef, M. (2016).** Consumer behavior in social commerce: A literature review. *Decision Support Systems, 86*, 95-108. https://doi.org/10.1016/j.dss.2016.04.001
   - *Relevance:* Organizing framework (SOR) for how social features shape consumer decisions; foundational for the domain.

2. **Busalim, A. H., & Hussin, A. R. C. (2016).** Understanding social commerce: A systematic literature review and directions for further research. *International Journal of Information Management, 36*(6), 1075-1088. https://doi.org/10.1016/j.ijinfomgt.2016.07.001
   - *Relevance:* Clarifies social-commerce features distinct from plain e-commerce (forums, ratings, communities).

3. **Hajli, M. N. (2015).** Social commerce constructs and consumer's intention to buy. *International Journal of Information Management, 35*(2), 183-191. https://doi.org/10.1016/j.ijinfomgt.2014.12.005
   - *Relevance:* Empirically links social constructs and trust to purchase intention.

4. **Pavlou, P. A., & Gefen, D. (2004).** Building effective online marketplaces with institution-based trust. *Information Systems Research, 15*(1), 37-59. https://doi.org/10.1287/isre.1040.0015
   - *Relevance:* Institution-based trust and feedback mechanisms for marketplaces; guides trust design.

5. **Resnick, P., Zeckhauser, R., Swanson, J., & Lockwood, K. (2006).** The value of reputation on eBay: A controlled experiment. *Experimental Economics, 9*(2), 79-101. https://doi.org/10.1007/s10683-006-4309-2
   - *Relevance:* Causal evidence that reputation raises willingness-to-pay (~8.1%); justifies visible seller reputation.

6. **Mayayise, T. O. (2024).** Investigating factors influencing trust in C2C e-commerce environments: A systematic literature review. *Data and Information Management, 8*(1), 100056. https://doi.org/10.1016/j.dim.2023.100056
   - *Relevance:* Recent C2C-specific consolidation of trust factors (reputation, reviews, pricing, profile photos, structural assurance, platform quality); directly frames the gap.

7. **Moriuchi, E., & Takahashi, I. (2022).** The role of perceived value, trust and engagement in the C2C online secondary marketplace. *Journal of Business Research, 148*, 76-88. https://doi.org/10.1016/j.jbusres.2022.04.029
   - *Relevance:* Recent evidence linking perceived value, trust, and engagement to reuse of C2C secondary marketplaces.

8. **Mokhberi, A., Huang, Y., Humbert, G., Obada-Obieh, B., Mehrabi Koushki, M., & Beznosov, K. (2024).** Trust, privacy, and safety factors associated with decision making in P2P markets based on social networks: A case study of Facebook Marketplace in USA and Canada. *Proceedings of the ACM CHI Conference on Human Factors in Computing Systems (CHI '24).*
   - *Relevance:* Recent study of trust/privacy/safety in a social-network-based P2P marketplace; directly informs the social-vs-safety trade-off.

### B. Existing systems / industry platforms

1. **Facebook Marketplace** - https://www.facebook.com/marketplace
   - Social-graph marketplace (profiles + Messenger; local and shipped).
   - *Relevance:* Shows value of social accountability and reach; documented weak local buyer protection and scam/no-show risk.

2. **OfferUp** - https://offerup.com
   - Mobile-first local marketplace; TruYou identity verification, seller ratings, public meetup spots; ended nationwide shipping in 2025.
   - *Relevance:* Demonstrates verification and ratings as trust tools; limited to local liquidity.

3. **Carousell** - https://www.carousell.ph
   - Category-based resale marketplace across Southeast Asia; listings, "bump", in-app chat, seller ratings.
   - *Relevance:* Closest regional analog; strong search/ratings but thin coverage outside major cities.

### C. Supporting technical sources (build stack)

1. **React Native / Expo** - https://docs.expo.dev - Cross-platform mobile framework (expo-router, Expo Go/EAS). *Relevance:* chosen client stack.
2. **Supabase** - https://supabase.com/docs - Auth, Postgres, Realtime, Storage, Row-Level Security. *Relevance:* backend for auth, listings, and messaging.

### Citation management

References are recorded in a consistent citation style (APA 7) and can be imported into Zotero/Mendeley from the DOIs above; the Facebook Marketplace CHI paper can be added via the ACM Digital Library.

**Acceptance criteria coverage:** [x] at least 5 relevant sources (8 academic + 3 systems); [x] directly related to the C2C/social-commerce domain; [x] includes both academic and practical systems; [x] full citation details recorded; [x] mix of influential classics (2004-2016) and recent studies (2022-2024).
