/* ==========================================================================
   CONTENT — the single source of truth for the whole site.
   Everything you see on the page comes from this file. Nothing else needs
   editing to change copy, swap an image, add a project or add a testimonial.

   IMAGES
   ------
   Every `image` field is a path relative to the project root, e.g.
       "assets/images/work/research-system-cover.jpg"
   Drop the real file at that path and it appears. Until then the site renders
   a labelled placeholder box in its place, so nothing breaks and you can see
   exactly which file is still missing. Recommended sizes are noted inline and
   listed in assets/images/README.md.

   ADDING A CASE STUDY
   -------------------
   Add one object to work.projects below. Its `slug` becomes the URL:
       case-study.html?id=<slug>
   Its `caseStudy.blocks` array is the body of that page. Two block types:
       { type: "text",  heading: "...", body: ["para 1", "para 2"] }
       { type: "image", image: "assets/images/work/...", alt: "...",
         caption: "optional line under the image" }
   Add, remove and reorder blocks freely — the page renders them in order.
   ========================================================================== */

window.CONTENT = {

  /* ---- Global -------------------------------------------------------- */
  site: {
    name: "Nare Kosbekian",
    title: "Nare Kosbekian — Product Designer",
    description: "Product designer with eight years in product and design, most recently leading design for a matchmaking platform used by 8M+ users across ten countries.",
    logoMark: "assets/brand/logo-mark.png",
    email: "nare.kosbekian@gmail.com",
    location: "Vancouver, BC",
    linkedinUrl: "https://www.linkedin.com/in/nare-kosbekian/",
    resumeUrl: "assets/resume%20-%20Nare%20Kosbekian.pdf",
    copyright: "© 2026 Nare Kosbekian. All rights reserved."
  },

  /* Header nav. `href` starting with "#" scrolls on the landing page and
     jumps back to it from a case-study page. */
  nav: {
    links: [
      { label: "Work",       href: "#work"    },
      { label: "About",      href: "#about"   },
      { label: "Let's Talk", href: "#connect" }
    ]
  },

  /* ---- Hero ---------------------------------------------------------- */
  hero: {
    titleLead: "A ",
    titleHighlight: "designer",
    titleTrail: " translating user research into product strategy.",
    body: [
      "I’ve scaled rigorous research across continents and designed products that move metrics."
    ],
    // ~900 x 940px, transparent PNG or a cut-out portrait works best
    portrait: { image: "assets/images/hero-portrait.webp", alt: "Nare Kosbekian holding a laptop" },
    // "I wear many hats!" — the portrait and the cursor's tag cycle through
    // these in order, looping (js/landing.js). The first is the portrait above
    // (no hat), so it needs no `image`. `cursor` is the tag graphic;
    // `cursorWidth` must equal that SVG's own width (its viewBox width), all
    // are 122 tall. Same ~985 x 1024 framing as the main portrait, transparent.
    hats: [
      { cursor: "assets/images/many_hats.svg",                                  cursorWidth: 272 },
      { image: "assets/images/IC_ProductDesigner.png", cursor: "assets/images/IC_ProductDesigner.svg", cursorWidth: 292 },
      { image: "assets/images/UX_Researcher.png",      cursor: "assets/images/UX_Researcher.svg",      cursorWidth: 235 },
      { image: "assets/images/Lead.png",               cursor: "assets/images/Design_Leader.svg",      cursorWidth: 231 }
    ],
    actions: [
      { label: "View Selected Works", href: "#work",                       style: "cta" },
      { label: "e-mail",              href: "mailto:nare.kosbekian@gmail.com", style: "secondary" },
      { label: "LinkedIn", icon: "assets/icons/linkedin.svg?v=4", href: "https://www.linkedin.com/in/nare-kosbekian/", style: "secondary", social: "linkedinUrl" }
    ]
  },

  /* ---- Three value props under the hero ------------------------------ */
  highlights: [
    {
      title: "IC Product Designer",
      body: "I design for scale and iteration. Launch is the beginning. I redesign from continuous feedback and KPIs."
    },
    {
      title: "UX Researcher",
      body: "I build research systems that work across continents and languages. Every finding is tied to a decision."
    },
    {
      title: "Design Lead",
      body: "I grow design teams and mentor designers on strategy. I scaled design from 0→4 as the company grew 10→65+."
    }
  ],

  /* ---- Work ---------------------------------------------------------- */
  work: {
    title: "Featured Case Studies",
    linkLabel: "Explore case study",
    comingSoon: "Another story in the making",   // placeholder in the empty slot after an odd number of cards (wide layout only)

    projects: [
      {
        slug: "research-system",
        title: "Optimizing the Upgrade Path to Drive Subscription Growth",
        summary: "Research-driven redesign of the payment flow to reduce upgrade hesitation.",
        tags: ["Product Design", "User Testing", "Monetization"],   // landing-page card tags
        // Card cover: ~1330 x 660px (2:1). `bg` frames the image on a solid
        // colour instead of cropping it edge-to-edge — this particular cover
        // is a UI mockup with transparent margins, not a bleed photo.
        cover: {
          // Fallback if js/covers.js doesn't load: the flat image.
          image: "assets/images/work/research-system-cover.png?v=5", alt: "Research system case study", bg: "#C1E3FF",
          // The landing-page card is interactive instead (js/covers.js): the three plan cards
          // beside a phone — point at a card and the phone shows that plan's purchase screen.
          interactive: {
            type: "plan-tiers",
            label: "Interactive demo of the subscription plans: point at the Silver, Gold or Platinum card to see its purchase screen",
            start: 2,
            tiers: [
              { key: "silver",   name: "Silver",   card: "assets/images/work/plan-card-silver.png",   screen: "assets/images/work/plan-screen-silver.png?v=2",   screenAlt: "The Silver plan purchase screen, listing who likes you, who visited your profile, 200 daily likes, weekly rewinds and no ads" },
              { key: "gold",     name: "Gold",     card: "assets/images/work/plan-card-gold.png",     screen: "assets/images/work/plan-screen-gold.png?v=2",     screenAlt: "The Gold plan purchase screen, listing weekly chats, boosts and read receipts on top of the Silver features" },
              { key: "platinum", name: "Platinum", card: "assets/images/work/plan-card-platinum.png", screen: "assets/images/work/plan-screen-platinum.png?v=2", screenAlt: "The Platinum plan purchase screen, listing daily chats, advanced preferences and hide-me mode on top of the Gold features" }
            ]
          }
        },

        // Real content, ported from the Figma "Work 1" frame (105:2141) —
        // see js/case-study.js for what `badges`, `group` and the `list`
        // shape inside a text block's `body` actually render as.
        caseStudy: {
          links: [
            [
              { icon: "assets/icons/app-store.svg?v=2", text: "App Store", href: "https://apps.apple.com/us/app/alkhattaba-muslim-marriage/id910944079" },
              { icon: "assets/icons/google-play.svg?v=2", text: "Google Play Store", href: "https://play.google.com/store/apps/details?id=com.et3arraf.Et3arrafApp&hl=en&gl=US&click_id=08b5092f-0743-4d57-a61f-12b49a6a8861" },
              { text: "https://www.alkhattaba.com/", href: "https://www.alkhattaba.com/" }
            ]
          ],
          badges: [
            "Product Design", "Subscription/Monetization", "UX Research",
            "User Testing", "A/B Testing", "Usability Testing"
          ],
          blocks: [
            {
              type: "image",
              image: "assets/images/work/research-system-usability-cards.png?v=4",
              alt: "A hand holding a sticky note reading \"Run a usability test\" in front of the Silver, Gold, and Platinum subscription tier cards and the feature comparison table",
              bg: "#C1E3FF",
              fit: "cover",
              height: "200px",
              align: "bottom"
            },
            {
              type: "group",
              blocks: [
                {
                  type: "text",
                  variant: "note",
                  body: ["Due to an NDA, specific metrics and product details have been anonymized. The case study focuses on my research methodology and design thinking."]
                },
                {
                  type: "text",
                  heading: "Contribution & Team",
                  body: [{ lines: ["Role: Lead Product Designer | End-to-end research, UX/UI design, A/B testing, Usability testing.", "Team: Senior UI Designer, Data Analyst, Product Manager, Head of CS"] }]
                },
                {
                  type: "text",
                  heading: "Problem Statement",
                  body: ["The App offered two subscription packages, but app store reviews and customer support tickets revealed persistent user confusion. Users didn't understand what they'd get from each package, thought one was an upgrade of the other, or assumed they already had access to features they didn't. This confusion directly impacted conversion rates and drove churn."]
                },
                {
                  type: "text",
                  heading: "Goals & Objectives",
                  body: [
                    "I needed to understand why users were confused and where the friction points were in the subscription flow. My goal was to diagnose the specific UX barriers blocking conversion, then design and validate a solution that reduced confusion and improved subscription adoption.",
                    "Success meant: users could quickly understand the difference between packages, easily compare their options, and confidently make a subscription decision without churn."
                  ]
                },
                {
                  type: "text",
                  heading: "Impact",
                  body: [{
                    list: "cards",
                    items: [
                      { icon: "assets/icons/cs-impact-trend.svg", text: "Increased conversion rates by addressing the five key friction points identified in user research" },
                      { icon: "assets/icons/cs-impact-compare.svg", text: "Eliminated package confusion by adding feature comparison and clarity-focused UI changes" },
                      { icon: "assets/icons/cs-impact-team.svg", text: "Built design foundations that guided subscription UX across the platform" }
                    ]
                  }]
                }
              ]
            },
            {
              type: "group",
              blocks: [
            {
              type: "split",
              left: {
                heading: "I started by surveying ~1,200 users who had reported navigation issues.",
                body: [
                  "The survey revealed five main pain points:",
                  {
                    list: "ol",
                    items: [
                      "Users didn't understand what features came with each package",
                      "Users thought one package was an upgrade of the other (not separate options)",
                      "Users perceived the pricing as too expensive",
                      "Users subscribed to one package but thought they had access to features from both",
                      "Users couldn't find where to access the subscription page"
                    ]
                  }
                ]
              },
              right: {
                type: "image",
                image: "assets/images/work/research-system-empathy-map.webp",
                // Real image is 2000x1850 — notably squarer than the split's
                // 624x478 box. `ratio` shows it in full via object-fit:
                // contain instead of cover cropping the THINKS/SAYS or
                // FEELS/DOES columns off the sides; `bg` matches its own
                // white canvas so any letterboxing is invisible.
                ratio: "2000 / 1850",
                width: "440px",
                bg: "var(--c-white)",
                alt: "Empathy map for the confused subscriber: Thinks — \"Which package is right for me?\", \"Is one an upgrade of the other?\", \"Do I really need this?\", \"Why is this so expensive?\", \"What features exactly will I unlock?\", \"Am I making the right choice?\", \"Where do I even find this?\". Feels — confused by package options, frustrated navigating the flow, uncertain about value, overwhelmed by decisions, hesitant to commit, anxious about cost, stuck (wants to proceed but can't). Says — \"I don't understand the difference between these\", \"This is too expensive\", \"I need to compare these side by side\", \"Where's the subscription page?\", \"Can I try a cheaper option?\", \"This doesn't make sense to me\". Does — abandons subscription flow, goes back and forth between package screens, seeks clarification (reads every detail multiple times), eventually buys anyway (or churns), uses features they don't have (confusion persists post-purchase)"
              }
            },
                {
                  type: "text",
                  body: [
                  "With these pain points clear, my team created high-fidelity wireframes exploring different solutions: revised package positioning, pricing tiers, feature comparison mechanisms, and store page placement. I then conducted moderated usability testing with 10 mixed-gender users, where I moderated while a senior UI designer took structured notes. Users thought aloud as they navigated the prototypes, revealing friction in UI hierarchy, copy clarity, and the comparison workflow.",
                  "Based on those insights, I refined the design and ran a formal A/B test with 20 users on two final directions, testing variations in card UI (colour & pattern), button hierarchy, pricing display, and comparison table placement."
                  ]
                }
              ]
            },
            {
              type: "text",
              heading: "I identified recurring pain points through usability testing.",
                  body: [
                    "During usability testing, users navigated the prototypes while thinking aloud. I observed consistent friction points:",
                    {
                      list: "impact",
                      items: [
                        "UI & Visual Confusion: Some users were confused by colour choices and visual elements.",
                        "Copy Clarity: Users didn't fully understand what certain features actually did.",
                        "Comparison Workflow: Users repeatedly went back and forth between packages, struggling to compare what they'd get if they upgraded."
                      ]
                    },
                    "These findings showed that even with clearer positioning, users still needed a direct way to compare features side-by-side.",
                    "The A/B test would validate which visual and structural approach worked best."
                  ]
                },
                {
                  type: "group",
                  blocks: [
                    {
                    type: "text",
                    heading: "Based on the insights, I made four core design decisions:",
                    body: [
                      {
                        list: "ol",
                        items: [
                          "Upgrade/Downgrade System: Instead of two separate packages, I restructured them as cumulative tiers so users clearly understood what they gained by upgrading.",
                          "Crossgrade Options: Added pricing flexibility (1 week, 1 month, 1 year subscriptions within each tier) to address the \"too expensive\" feedback and give users affordable entry points.",
                          "Repositioned Store Page: I moved the subscription page to a more discoverable location in the app navigation, addressing the \"can't find it\" pain point.",
                          "Bottom Sheet Triggers: When users tried to use a premium feature, a bottom sheet appeared offering a shortcut to subscribe, reducing friction for intent-driven conversions.",
                          "Comparison Table with Tooltips: I added a feature-by-feature comparison table with an info icon that opened tooltips explaining each feature, directly addressing the comparison workflow friction."
                        ]
                      }
                    ]
                    },
                    {
                    type: "image",
                    // ?v=2 cache-busts this — the file was edited in place
                    // (background matted out to transparent) without renaming.
                    image: "assets/images/work/research-system-journey-diagram.png?v=2",
                    // Figma's own box for this is 352px tall — not the raw
                    // image's 707px. `bg: transparent` keeps the contain-fit
                    // (no-crop) treatment without the tint.
                    height: "352px",
                    bg: "transparent",
                    alt: "Diagram: Subscription Decision Journey, before and after — before: user tries premium, pop-up triggered, sees two confusing packages, compares back and forth, gets frustrated, churns or buys confused; after: user tries premium, bottom sheet triggered, views clear cumulative tiers, compares plans and understands features, selects a pricing tier, confident purchase"
                    }
                  ]
                },
                {
                  type: "group",
                  blocks: [
                    {
                      type: "text",
                    heading: "I tested final design directions with 20 mixed-gender users",
                    body: [
                      "Test A:",
                      {
                        list: "ul",
                        items: [
                          "Pastel colours, no pattern element in the background",
                          "\"Compare Plan\" as primary button below packages section",
                          "Final pricing shown inside the package card"
                        ]
                      },
                      "Test B:",
                      {
                        list: "ul",
                        items: [
                          "Vivid but light colours with Islamic background pattern",
                          "\"Compare\" as tertiary button in top right of packages section",
                          "Final pricing shown in primary button (\"Continue for $XYZ\")"
                        ]
                      },
                      "Test B won with 14/20 users choosing it. Users found the pattern more visually distinctive, the tertiary button less bulky, and the pricing in the call-to-action button clearer for transparency before payment."
                    ]
                    },
                    {
                    type: "image-row",
                    images: [
                      {
                        // ?v=4 — same filename, replaced content.
                        image: "assets/images/work/research-system-ab-test-1.png?v=4",
                        alt: "Screenshots comparing the Primary Button placement (variant A) against the Tertiary Button placement (variant B) for \"Compare Plans\", with hand-drawn circular-arrow annotations",
                        bg: "#C1E3FF",
                        width: "360.91px",
                        height: "276.47px",
                        align: "bottom"
                      },
                      {
                        // ?v=5 — same filename, replaced content.
                        image: "assets/images/work/research-system-ab-test-2.png?v=5",
                        alt: "Screenshots comparing the total price shown inside the pricing card (variant A) against the total price shown in the \"Continue\" button (variant B), with hand-drawn annotations reading \"Total in card\" and \"Total in Button\"",
                        bg: "#C1E3FF",
                        width: "360.91px",
                        height: "276.47px"
                      }
                    ]
                    }
                  ]
                },
                {
                  type: "group",
                  blocks: [
                    { type: "text", heading: "Outcome" },
                    {
                      type: "split",
                      left: {
                        type: "text",
                        body: [
                          "Post-launch, the redesigned subscription flow delivered measurable improvements. By tracking KPI on PowerBI with the help of the data analyst, I noticed that the conversion rates increased, and critically, churn dropped among users who previously couldn't afford the full packages, they now had affordable 1-week entry points that satisfied their needs without abandonment."
                        ]
                      },
                      right: {
                        type: "image",
                        image: "assets/images/work/research-system-outcome-compare.webp",
                        ratio: "2000 / 994",
                        width: "480px",
                        bg: "#F0F9FF",
                        alt: "Side-by-side comparison of the Store plans table, the Refine Your Matching Experience upsell, and the Profile plan overview screens"
                      }
                    },
                    {
                      type: "text",
                      body: [
                        "The clearest validation came from support: months after launch, there were no new tickets about package confusion. Users understood their options, made confident decisions, and stayed subscribed.",
                        "The A/B test insights favouring pattern, tertiary button for \"compare plans\", and transparent pricing in the CTA, became the design standard across future subscription features in the app."
                      ]
                    }
                  ]
                },
            {
              type: "image-row",
              images: [
                { video: "assets/images/work/research-system-outcome-1.mp4?v=2", poster: "assets/images/work/research-system-outcome-1-poster.webp", alt: "Screen recording: browsing the plans comparison table and PowerUps on the Store page" },
                { video: "assets/images/work/research-system-outcome-2.mp4?v=2", poster: "assets/images/work/research-system-outcome-2-poster.webp", alt: "Screen recording: the Weekly Power Bundle upsell, subscribing to a 1-week starter plan" },
                { video: "assets/images/work/research-system-outcome-3.mp4?v=2", poster: "assets/images/work/research-system-outcome-3-poster.webp", alt: "Screen recording: reviewing the Platinum plan's full feature list on the Profile page" }
              ]
            }
          ]
        }
      },

      {
        slug: "vouch",
        title: "An AI-Built App That Fixed Freelance Trust and Collaboration",
        summary: "A 1st-place hackathon project, designed by me and built with AI.",
        tags: ["AI Prototyping", "UI Design", "Hackathon winner"],   // landing-page card tags
        cover: {
          // Fallback if js/covers.js doesn't load: the flat image.
          image: "assets/images/work/vouch-thumbnail.png?v=2", alt: "The Vouch app showing a collaborator profile card, beside the Vouch mascot holding a first-place trophy", bg: "#FFF190",
          // The landing-page card is interactive instead (js/covers.js): the mascot with its
          // trophy, beside profile cards to swipe — drag left to pass, right to like. Fictional
          // profiles, the same ones the case study shows. `pos` is the photo's face crop.
          interactive: {
            type: "swipe-cards",
            mascot: "assets/images/work/vouch-mascot-trophy.png",
            mascotAlt: "The Vouch mascot holding a first-place trophy",
            label: "Interactive demo of the Vouch app: swipe the profile cards, or use the Pass and Like buttons",
            cards: [
              { name: "Lucia Ferreira", role: "Marketing Strategist", vouches: 1, image: "assets/images/work/vouch-card-lucia.jpg",   pos: "50% 22%" },
              { name: "Sana Qureshi",   role: "Frontend Developer",   vouches: 2, image: "assets/images/work/vouch-card-sana.jpg",    pos: "47% 38%" },
              { name: "Imani Okafor",   role: "UX Researcher",        vouches: 2, image: "assets/images/work/vouch-card-imani.jpg",   pos: "50% 30%" },
              { name: "Marcus Bell",    role: "Copywriter",           vouches: 3, image: "assets/images/work/vouch-card-marcus.webp", pos: "50% 25%" }
            ]
          }
        },

        // Hackathon project (UXDH 2026 Mini Hackathon) — not launched publicly.
        caseStudy: {
          theme: { "--cs-accent": "#7A6A0F", "--cs-accent-soft": "#FDF6C9" },
          subtitle: "Solo freelancers can find collaborators easily. They can't tell who will deliver. I designed Vouch, a matching app that shows proof of trust before the first message, and built the prototype with AI in a day.",
          award: "1st place of 9 teams, UXDH 2026 Mini Hackathon",
          badges: ["Product Design", "UX Strategy", "Problem Framing", "User Journey", "Prototyping with AI", "Hackathon winner"],
          blocks: [
            {
              type: "image",
              image: "assets/images/work/vouch-cover.png",
              alt: "Three screens of the Vouch app: Events and community, the Collab shortlist card for Sana Qureshi, and the Collab Time match screen",
              bg: "#FFF190",
              fit: "cover",
              height: "200px"
            },
            {
              type: "group",
              blocks: [
                {
                  type: "text",
                  heading: "My role and context",
                  body: [
                    { lines: [[{ strong: "My role:" }, " Product Designer on a team of four. I framed the problem and the user, designed the UX flows and trust model, and built the clickable prototype, including most of the UI of the main flow, with Claude Code and Figma AI."]] },
                    { lines: [[{ strong: "What I did" }]] },
                    {
                      list: "ul", bullets: true, flush: true,
                      items: [
                        "Wrote the persona details.",
                        "Mapped the User Journey.",
                        "Analysed indirect competitors.",
                        "Merged the team's work into one product.",
                        "Polished and fine-tuned the UI in Figma and Claude.",
                        "Prototyped with Claude Code and deployed it with GitHub.",
                        "Presented the demo to the other teams and the judges."
                      ]
                    },
                    { lines: [[{ strong: "Team:" }, " Nare Kosbekian, Daria Smirnova, Wei Wong and Etta Kwok. We came from different backgrounds and experience levels, and met for the first time at the hackathon."]] },
                    "UXDH 2026 was a one-day design hackathon on the theme \"Designing for Meaningful Connection.\" Teams had about five to six hours to pick one user and one problem, then deliver a problem statement, a key insight, a clickable prototype (discover, connect, follow up) and a short pitch. Judges scored problem understanding, solution and creativity, user experience, impact and feasibility, and presentation.",
                    "I built the business strategy, UX strategy and prototype with Claude and Claude Code. I wrote the flow and the rules, reviewed each version against the flow, and corrected what didn't match."
                  ]
                },
                {
                  type: "text",
                  variant: "note",
                  body: ["Hackathon note: the dataset figures in this case study came from a synthetic dataset supplied by the organisers (12 fictional participants). The people, portfolios and events in the prototype are fictional too. I treat the numbers as directional signals, not findings."]
                },
                {
                  type: "text",
                  heading: "Problem Statement",
                  body: [
                    "Rave can find people. What he cannot tell is which of them is safe to bring into a client's project.",
                    "Rave is 24, a graphic design graduate freelancing from home in Vancouver. Clients keep asking for skills he doesn't have, like development or copywriting, so taking bigger projects means partnering with other specialists. But he works alone most days, has lost touch with his classmates, and mostly lurks in online design communities instead of posting in them."
                  ]
                },
                {
                  type: "image-row",
                  equalHeight: true,
                  images: [{ image: "assets/images/work/vouch-persona-basic.jpg?v=2", alt: "Persona card for Rave, the solo freelancer: age 24, graphic design graduate in Vancouver, with goals, frustrations and behaviours", ratio: "3712 / 3136" }, { image: "assets/images/work/vouch-persona-more.jpg?v=3", alt: "More about Rave: sticky notes covering interests, influences, goals, needs and expectations, motivations, and pain points", ratio: "6596 / 3136" }]
                },
                {
                  type: "text",
                  body: [
                    "The partner's work goes out under his name, and he owns the client relationship. A strong portfolio shows taste, thinking process and skills. It doesn't show whether someone communicates well or keeps their commitments.",
                    { lines: [[{ strong: "Reframed question:" }, " How might we help Rave find collaborators he can trust with a paying client's work, without cold messages or crowded events?"]] }
                  ]
                },
                {
                  type: "text",
                  heading: "Objectives and Goals",
                  body: [
                    { lines: [[{ strong: "Goal:" }, " take Rave from \"I need a developer for this project\" to a first conversation with someone he would put in front of a client, at the lowest social risk possible."]] },
                    { lines: [[{ strong: "Design objectives" }]] },
                    {
                      list: "ol", flush: true,
                      items: [
                        [{ strong: "Show trust before the first message:" }, " identity, proof of work and past collaborators' vouches are visible on every profile."],
                        [{ strong: "Remove the cold message:" }, " a first interaction that takes one tap and costs nothing if declined."],
                        [{ strong: "Protect Rave's client relationship:" }, " collaborators talk only to Rave, and client details stay private."],
                        [{ strong: "Stay useful with few users:" }, " a small, curated shortlist instead of an endless feed."],
                        [{ strong: "Keep trust growing:" }, " every finished project adds to a collaborator's record."]
                      ]
                    },
                    "The brief also set four constraints I designed inside: limited time, limited social energy, the cold start, and sustainability."
                  ]
                },
                {
                  type: "text",
                  heading: "Research Focus",
                  body: [
                    "I ran no usability sessions on the prototype. The design rests on the persona, the hackathon brief, a 12-person synthetic research dataset and research from the team.",
                    { lines: [[{ strong: "Persona." }, " Rave's own pain point: a portfolio doesn't show whether someone is trustworthy. Before reaching out, he needs to understand a person's skills, availability and interest in collaborating."]] },
                    { lines: [[{ strong: "User interviews and journey." }, " The team ran user interviews and mapped the user journey."]] },
                    { lines: [[{ strong: "Competitors." }, " The team researched competitors, and I analysed indirect ones."]] },
                    {
                      type: "split",
                      gap: "40px",
                      left: {
                        body: [
                          { lines: [[{ strong: "Dataset signals (n = 12, synthetic, directional only):" }]] },
                          {
                            list: "ul", bullets: true, flush: true,
                            items: [
                              "4 of 12 said cold outreach goes unanswered. The average reply rate to cold messages was about 25%.",
                              "3 of 12 wanted connections tied to real work. One participant, a Vancouver freelancer, said: \"I don't need another contact. I need someone to build with.\"",
                              "Participants averaged about 420 professional connections and about 5 meaningful ones.",
                              "Preferred meeting format: 1:1 introduction (3 of 12) and small group (3 of 12) led, then project-based (2 of 12)."
                            ]
                          }
                        ]
                      },
                      right: {
                        type: "image",
                        image: "assets/images/work/vouch-agreement-scores.png?v=2",
                        alt: "Bar chart of average agreement scores on a 1 to 5 scale, synthetic data: part of a professional community 2.2; networking events feel worth my time 2.6; have someone to ask for career advice 2.8; follow up after meeting someone 2.8; know where to find relevant events 2.9; confident starting conversations with professionals 3.1",
                        ratio: "3788 / 2148",
                        width: "424px",
                        bg: "transparent",
                        square: true
                      }
                    },
                    "The dataset skews toward design, tech and business graduates in cities, and the answers are self-reported.",
                    {
                      type: "image",
                      image: "assets/images/work/vouch-survey-summary.png?v=2",
                      alt: "Summary table calculated from 12 synthetic survey responses, with average, minimum and maximum for each measure and averages for job seeking, employed, and freelance or gig groups. Overall averages include 420 professional connections, 5.3 meaningful connections, a 25% reply rate to cold messages, and 2.2 out of 5 for feeling part of a professional community. Sample: 5 job seeking, 4 employed, 2 freelancing, 1 part-time or gig.",
                      ratio: "3500 / 2276",
                      width: "832px",
                      bg: "transparent",
                      square: true
                    }
                  ]
                },
                {
                  type: "text",
                  heading: "Rave doesn't need more contacts. He needs evidence that a stranger will deliver, and a low-risk way to start the conversation.",
                  accentBold: true,
                  body: [
                    {
                      list: "ol",
                      items: [
                        [{ strong: "A portfolio shows taste, not reliability." }, " The risk Rave carries is not finding a developer. It is whether that developer will hit a client's deadline. That proof has to come from people who have worked with them."],
                        [{ strong: "The first message is the most expensive step." }, " Cold outreach gets few replies in the dataset, and Rave tends to lurk instead of post. Asking him to write to strangers asks him to do the thing he avoids."],
                        [{ strong: "Contacts don't become collaborators. Projects do." }, " Participants held hundreds of contacts and a handful of meaningful ones, and several wanted connections tied to real work. A match needs a reason, and the best one is a specific piece of work."]
                      ]
                    }
                  ]
                },
                {
                  type: "text",
                  heading: "The flow follows Rave through three stages:",
                  body: ["Discover, Connect and Follow-up. The prototype covers Discover, Connect and the meeting plan. The Follow-up loop that produces vouches is designed but not built."]
                },
                {
                  type: "image-row",
                  equalHeight: true,
                  images: [{ image: "assets/images/work/vouch-ux-flow.jpg?v=3", alt: "UX flow in three stages. Discover: sign-up and a daily shortlist of vouched collaborators. Connect: like or pass, a paid reach-out credit, chat and a meeting. Follow-up: project room, private feedback and a vouch.", ratio: "11136 / 2227" }]
                },
                {
                  type: "text",
                  accentBold: true,
                  body: [
                    {
                      list: "ol",
                      items: [
                        [{ strong: "Lead with the work, then the person." }, " Each shortlist card opens with a preview of a real project and what the collaborator did on it. LinkedIn and portfolio links sit under it, and scrolling the card expands the project, tools and working style. This answers Rave's need to understand skills and availability before reaching out."],
                        [{ strong: "Stack the trust signals and say how strong each one is." }, " Cards show identity verified or pending, a vouch count, and structured vouches such as \"Delivered on the agreed date\" and \"Communicated clearly\". Records are labelled by how they were checked, for example \"Confirmed by collaborator\" or \"Self-reported\". A verified-only filter is on by default. The profile page also states that missing records are not a negative signal, so newcomers aren't penalised. This is the answer to insight 1."],
                        [{ strong: "Like or pass, with nothing at stake." }, " A mutual like opens a \"Collab Time\" screen and a chat. A pass is silent: the person is not told. Nobody writes a cold message, which answers insight 2."],
                        [{ strong: "Reach-out: one scarce way to say \"I want to work with you.\"" }, " With no match yet, Rave can spend a credit on a note tied to one of that person's portfolio pieces. Until they reply, his chat shows \"Waiting for a response\" and the message box is locked, so it can't turn into spam. The credit comes back when they reply. On the other side it arrives as a chat request they can accept, ignore, report or block. Reach-out is a paid Plus feature."],
                        [{ strong: "Rave is the only voice to the client." }, " Chats are private between Rave and one collaborator, and client names stay hidden until he shares a brief. Collaborators never talk to clients."],
                        [{ strong: "Meet on terms that fit his energy." }, " After a match, Rave picks coffee in person or virtual from three time options. The chat adds a safety prompt: choose a public place and tell a friend, or send the video link a day before. Every card and chat has report and block, and only Vouch sees reports."],
                        [{ strong: "Close the loop so vouches come from real work." }, " After delivery, both sides give private feedback, a vouch is added, and the collaborator is saved to Rave's trusted collaborators. This is where the trust signals in decision 2 come from."]
                      ]
                    },
                    { lines: [[{ strong: "Starting the conversation.", plain: true }, " A teammate suggested helping Rave when he doesn't know what to ask, so the chat offers a panel of suggested questions, such as how the other person likes to share feedback. This lowers the cost of a first message (insight 2). The prompts in the prototype are scripted, not AI-generated, so this is a concept to test, not a working feature."]] }
                  ]
                },
                {
                  type: "image",
                  lead: "The first draft of the UX and UI built with Claude Code and Figma AI",
                  image: "assets/images/work/vouch-draft-screens.png",
                  alt: "Five first-draft screens: a collaborator card with Pass, Reach out and Like buttons, the Collab Time match screen, a chat for deciding how to meet, a confirmed virtual coffee, and a reach-out note form",
                  ratio: "2591 / 1134",
                  width: "650px",
                  bg: "transparent"
                },
                {
                  type: "split",
                  gap: "40px",
                  heading: "Outcome",
                  left: {
                  body: [
                    "The team won first place at UXDH 2026, out of nine teams. Vouch exists as a clickable prototype. I have no usage data and no test results, so the win is the only external signal and I make no impact claims beyond it.",
                    { lines: [[{ strong: "What exists" }]] },
                    {
                      list: "ul", bullets: true, flush: true,
                      items: [
                        "A Collab shortlist with swipe or button actions and filters, a match screen, and a chat inbox with requests and a waiting state.",
                        "A meeting planner with safety prompts, Events and Community pages for Vancouver, and Rave's own profile.",
                        "Accessibility basics: every swipe has a button, touch targets are at least 44px, controls are labelled, and animation respects reduced-motion settings."
                      ]
                    },
                    { lines: [[{ strong: "What is not built:" }, " the follow-up loop (project room, feedback, vouches), sign-up and identity verification, and payments. The AI Score on Rave's profile, a teammate's idea, is an example number marked as not calculated."]] },
                    { lines: [[{ strong: "What I would test next (proposed, not done):" }, " moderated think-aloud sessions with 5 to 6 freelancers. Tasks: find a collaborator for a brief, explain what each trust label means, send a reach-out, and describe what the waiting state tells them."]] }
                  ]
                  },
                  right: {
                    type: "image",
                    video: "assets/images/work/vouch-outcome-demo.mp4",
                    poster: "assets/images/work/vouch-outcome-demo-poster.jpg",
                    alt: "Screen recording of the Vouch prototype: browsing a collaborator's profile and vouches, setting filters, matching on the Collab Time screen, and arranging a coffee in chat",
                    ratio: "9 / 16",
                    width: "300px"
                  }
                },
                {
                  type: "image",
                  image: "assets/images/work/vouch-outcome-main-screens.png",
                  alt: "Five screens from the Vouch prototype: a shortlist card for a frontend developer, the Collab Time match screen, a chat for deciding how to meet, a confirmed virtual coffee, and a reach-out note form with three portfolio pieces to choose from",
                  ratio: "1726 / 751",
                  width: "650px",
                  bg: "transparent"
                }
              ]
            }
          ]
        }
      },
      {
        slug: "verification-flow",
        title: "Decoding User Churn in a Food Delivery App",
        summary: "Qualitative research uncovering the UX pain points driving user abandonment.",
        tags: ["UX Research", "Usability Testing", "User Churn"],   // landing-page card tags
        // `fit: "cover"` fills the whole card (cropping the image's edges) instead of
        // letterboxing it on `bg`; `scale` (e.g. 1.1) enlarges it further about its centre; `shiftX` nudges it sideways.
        cover: {
          image: "assets/images/usability-testing.png", alt: "Moderated usability testing sessions of the Toters food delivery app", bg: "#CFFCF1", fit: "cover", shiftX: "10px",
          // Three sticky notes pop onto the participants, one after another (js/covers.js).
          // x / y are the note's top-left corner and w its width, all in % of the card's width.
          overlay: {
            type: "sticky-notes",
            notes: [
              { text: "Images are taking time to load and I wouldn\u2019t order without seeing what it looks like", x: 19.6, y: 32.5, w: 25, r: -2 },
              { text: "I have no idea how to recharge services, so frustrating!!", x: 33, y: 17.5, w: 25, r: 2 },
              { text: "I recently switched to a competitor because my favourite items sold out quickly here", x: 51.3, y: 35.9, w: 25, r: -2 }
            ]
          }
        },

        // Ported from the Figma "Work 2" frame (node 516:796) via its PDF export.
        caseStudy: {
          theme: { "--cs-accent": "#00745E", "--cs-accent-soft": "#ECFCF8", "--cs-cards-gap": "12px", "--cs-text-gap": "0px" },
          links: [
            [
              { icon: "assets/icons/app-store.svg?v=2", text: "App Store", href: "https://apps.apple.com/us/app/toters-%D8%AA%D9%88%D8%AA%D8%B1%D8%B2/id1015006220" },
              { icon: "assets/icons/google-play.svg?v=2", text: "Google Play Store", href: "https://play.google.com/store/apps/details?id=com.toters.customer&hl=en" },
              { text: "https://www.totersapp.com/", href: "https://www.totersapp.com/" }
            ]
          ],
          badges: ["UX Research", "UX Design", "User Churn", "User Testing", "Usability Testing", "User Interviews"],
          blocks: [
            {
              type: "image",
              image: "assets/images/image-casestudy2.png",
              alt: "Screens from the Toters food delivery app beside the Toters tomato logo",
              bg: "#99EAD6",
              fit: "cover",
              scale: 1.3,
              shiftY: "-20px",
              height: "200px"
            },
            {
              type: "text",
              heading: "Contribution & Team",
              body: [{ lines: [
                "Role: UX Researcher (solo contractor) | End-to-end research, Usability testing moderator, UX design analysis.",
                "I was handed this project to figure out why Toters was experiencing a significant decline in active users over six months. Working independently, I designed and executed the research from problem scoping through findings and recommendations."
              ] }]
            },
            {
              type: "text",
              heading: "Problem Statement",
              body: ["Toters is a delivery app in Lebanon that connects users with restaurants, grocery stores, and courier services for fast delivery. The app was experiencing a significant decline in active users over six months. Despite previous success attracting users, the app saw steady drops in both new sign-ups and returning customers. Analytics showed increased drop-off rates during key user journey moments, but the why remained unclear. Understanding the root causes was critical to reversing churn and rebuilding retention."]
            },
            {
              type: "text",
              heading: "Goals & Objectives",
              body: [
                { lines: [
                  "The goal of this study was to uncover the reasons behind the recent decline in active users by identifying specific pain points, understanding user attitudes, and evaluating external factors (such as competition or economic changes) affecting retention.",
                  "",
                  "To achieve this, I structured the research around four key domains:"
                ] },
                {
                  list: "ul",
                  flush: true,
                  bullets: true,
                  items: [
                    [{ strong: "User Experience Flow:" }, " Which features or tasks create the most friction in the user journey?"],
                    [{ strong: "User Perception of Features:" }, " How do users feel about the app's features and why?"],
                    [{ strong: "Technical Issues:" }, " What performance problems are users experiencing and how do they affect usage?"],
                    [{ strong: "Competitor Landscape:" }, " What external factors, competition, economics, alternatives are driving abandonment?"]
                  ]
                }
              ]
            },
            {
              type: "text",
              heading: "Impact",
              body: [{
                list: "cards",
                items: [
                  { icon: "assets/icons/search.svg?v=2", text: "Identified 5 specific churn drivers through research with 7 participants, revealing operational and feature discoverability as critical barriers." },
                  { icon: "assets/icons/check-box.svg?v=2", text: "Provided actionable recommendations with participant consensus, enabling the team to prioritize high-impact retention improvements." },
                  { icon: "assets/icons/list.svg?v=2", text: "Established research infrastructure and documented limitations to guide future validation across expanded demographics." }
                ]
              }]
            },
            {
              type: "group",
              blocks: [
                {
                  type: "split",
                  gap: "32px",
                  left: {
                    heading: "For the qualitative usability testing, I recruited 7 participants",
                    body: [{ lines: [
                      "I employed a mixed-methods approach combining qualitative usability testing with competitive analysis and analytics review.",
                      "For the qualitative component, I recruited 7 participants, a mix of churned and active users across Beirut and Mount Lebanon, ages 20–45, representing both iOS and Android users with varying education and occupational backgrounds.",
                      "",
                      "Participants signed consent forms and participated in moderated usability testing sessions where I acted as moderator while taking structured notes. Users thought aloud as they completed key activities: placing an order, adding and removing items from cart, locating and purchasing recharge subscriptions, browsing restaurants, and navigating the checkout flow.",
                    ] }]
                  },
                  right: {
                    type: "image",
                    image: "assets/images/usability-testing.png",
                    alt: "Moderated usability testing sessions: Toters app screens (menu, discounts, recharge search) beside video-call tiles of the participants and the moderator",
                    bg: "#ECFCF8",
                    fit: "cover",
                    shiftX: "15px",
                    width: "480px",
                    height: "400px"
                  }
                },
                {
                  type: "text",
                  body: [{ lines: [
                    "I structured the sessions around four research domains: user experience flow (identifying frustrations and barriers to key tasks), user perception of features, technical performance issues, and the competitive landscape (understanding why users switched to competitors).",
                    "",
                    "Additionally, I reviewed app analytics to identify behavioural patterns and drop-off points, and conducted competitive analysis comparing the app's features, pricing, and user reviews against top regional competitors."
                  ] }]
                }
              ]
            },
            {
              type: "text",
              heading: "Five pain points emerged, driving frustration and churn:",
              body: [
                {
                  list: "insights",
                  items: [
                    { title: "Delivery Times Exceed Estimates", lines: [
                      "Users experienced deliveries that consistently exceeded the estimated time range. Frustrated by the lack of transparency on reasons for delays, several participants reported switching to competitors offering guaranteed sub-15-minute delivery.",
                      "As one participant noted: \"Delivery time on the checkout page is not accurate.\""
                    ] },
                    { title: "Recharge Subscriptions Are Hidden", lines: [
                      "90% of participants didn't know they could purchase phone recharge subscriptions through the app. The feature was only accessible as an add-on when ordering food, not as a standalone product. Users had switched to dedicated apps for this task.",
                      "One participant stated: \"Assumed he can recharge without ordering food.\""
                    ] },
                    { title: "Frequent Stockouts of Popular Items", lines: [
                      "Items on “Fresh” were regularly marked out of stock and never updated, even weeks later. Participants abandoned the app and switched to competitors like NoKnok and Godzilla to find the items they needed."
                    ] },
                    { title: "Slow Image Loading Hampers Browsing", lines: [
                      "Every testing session revealed the same friction: images took significant time to load. Participants blamed weak internet connections (a reality in Lebanon), but the root cause was unoptimized image file sizes.",
                      "Multiple participants noted: \"Images take time to load and she doesn't order if she doesn't see the images\" and \"slow loading of images slowed down the placing of an order because he didn't know what the item actually was or looked like.\""
                    ] },
                    { title: "Location-Based Favorites and Address Confusion", lines: [
                      "Multiple participants couldn't locate their saved favourites because the feature was tied to the location where they were added, not their current location. Additionally, the app defaulted to the last-used address rather than live location, causing checkout confusion."
                    ] }
                  ]
                }
              ]
            },
            {
              type: "text",
              heading: "I proposed five fixes for the barriers driving retention loss:",
              body: [{ lines: [
                { strong: "1. Delivery Times Exceed Estimates" },
                "Barrier: Users don't know why deliveries are delayed; lack of transparency drives switching to faster competitors.",
                "Design Solution: Implement real-time delivery tracking with dynamic ETA updates that adjust for traffic, order volume, and driver availability. Add status milestones beyond \"Order Confirmed\" and \"Preparing Order\" (e.g., \"Driver assigned,\" \"In transit,\" \"5 min away\") to rebuild user confidence.",
                "",
                { strong: "2. Recharge Subscriptions Are Hidden" },
                "Barrier: 90% of users didn't know this feature existed because it's only accessible as a cart add-on.",
                "Design Solution: Create a dedicated \"Subscriptions\" tab in the main navigation. Allow users to browse, purchase, and manage subscriptions independently without needing a food order. Surface this feature prominently in onboarding or through a banner.",
                "",
                { strong: "3. Frequent Stockouts of Popular Items" },
                "Barrier: Out-of-stock items aren't updated in real-time, wasting user time and driving frustration.",
                "Design Solution: Display real-time stock availability on menu items (e.g., \"Only 3 left\" or \"Out of stock\"). Allow users to set alerts for when items come back in stock. [Note: Requires inventory system integration from operations.]",
                "",
                { strong: "4. Slow Image Loading Hampers Browsing" },
                "Barrier: Unoptimized image sizes create perceived app slowness, especially on weak connections.",
                "Design Solution: Implement progressive image loading with placeholder cards that show item details (name, price, rating) while images load in the background. Use lazy loading so only visible items load initially. [Note: Requires image optimization from engineering.]",
                "",
                { strong: "5. Location-Based Favourites and Address Confusion" },
                "Barrier: Favourites are location-locked; app defaults to last-used address instead of current location.",
                "Design Solution: Build location-aware favourites that show relevant stores based on current GPS location. Add an address management interface where users can save multiple addresses (Home, Work, etc.) and set their current delivery location via GPS or manual entry. Default to the most recently used address within the current location rather than globally."
              ] }]
            },
            {
              type: "text",
              heading: "Reflection",
              body: [
                { lines: [
                  "This research provided valuable insights into user churn drivers, but with important limitations worth noting.",
                  "The participant sample represented high-literacy users ages 20–27, primarily from Beirut and Mount Lebanon areas. These demographics don't represent Toters' full user base, and the findings may not reflect pain points experienced by older users, lower-literacy segments, or users in less urban areas.",
                  "Additionally, this research focused on end users. Future cycles should include perspectives from delivery drivers and restaurant/business owners who list products on the app, as their experience directly impacts user satisfaction.",
                  "",
                  "To strengthen these findings, subsequent research should:"
                ] },
                {
                  list: "ul",
                  flush: true,
                  bullets: true,
                  items: [
                    "Expand age range to capture older user segments",
                    "Recruit from broader geographic areas across Lebanon",
                    "Include drivers and restaurant partners to understand supply-side friction",
                    "Conduct follow-up quantitative validation of the top pain points across a larger sample"
                  ]
                }
              ]
            },
            {
              type: "flow",
              spaceBefore: "30px",
              steps: [
                { phase: "Phase 1", title: "Diagnostic", lines: ["✓ Completed Qualitative testing with 7 users (ages 20-40, high literacy)", "5 pain points identified"] },
                { phase: "Phase 2", title: "Validate & Expand", lines: ["→ Q1 2025: Survey 200+ users, expand geographies (Tripoli, Byblos, Sidon)", "Include ages 45+, competitor mapping, ranked insights"] },
                { phase: "Phase 3", title: "Supply-Side & Impact", lines: ["→ Q2 2025: Interview drivers & restaurant partners", "Measure churn reduction post-launch, full ecosystem view"] }
              ]
            }
          ]
        }
      },

      /* --- The two cards below are still placeholders in the Figma file.
             Fill them in or delete the objects entirely — the grid reflows. */
      {
        slug: "project-four",
        hidden: true,   // not shown on the landing page until it has real content
        title: "Title",
        summary: "Lorem Ipsum is simply dummy text of the printing and typesetting industry.",
        cover: { image: "assets/images/work/project-four-cover.jpg", alt: "" },
        caseStudy: {
          hero: { image: "assets/images/work/project-four-hero.jpg", alt: "" },
          blocks: [
            { type: "text",  heading: "The problem", body: ["Replace with the context for this project."] },
            { type: "image", image: "assets/images/work/project-four-01.jpg", alt: "" },
            { type: "text",  heading: "The outcome", body: ["Replace with the result."] }
          ]
        }
      }
    ]
  },

  /* ---- About --------------------------------------------------------- */
  about: {
    title: "About me",
    body: [
      "Back in high school, I turned everything into websites on Google Sites. That instinct to structure and share ideas has stayed with me.",
      "Most recently, I spent five years leading product design at a tech startup serving 8M+ users worldwide. I stayed hands-on: designing flows and interfaces, and building the design foundations across platforms. That meant designing for 10+ countries, in both RTL and LTR, across very different cultural contexts. I also scaled usability testing across three continents, so every design decision was backed by how people actually use the product.",
      "Now I’m looking for products that matter, where clear research drives decisions and cultural understanding shapes the design.",
      "Outside of design, I’m usually exploring galleries, the mountains, and chasing the monthly ice cream flavours!"
    ],
    /* A slow vertical marquee of these 6 photos, replacing the old single
       portrait. Doubled at render time for a seamless loop — only these 6
       need filling in. Square, 180 x 180px each. */
    images: [
      { image: "assets/images/about/gallery-1.webp", alt: "" },
      { image: "assets/images/about/gallery-2.webp", alt: "" },
      { image: "assets/images/about/gallery-3.webp", alt: "" },
      { image: "assets/images/about/gallery-4.webp", alt: "" },
      { image: "assets/images/about/gallery-5.webp", alt: "" },
      { image: "assets/images/about/gallery-6.webp", alt: "" }
    ]
  },

  /* ---- Testimonials -------------------------------------------------- */
  testimonials: {
    title: "Recommendations",
    startIndex: 0,   // which testimonial is shown by default (0-based)
    items: [
      {
        // Square avatar, ~112 x 112px
        avatar: { image: "assets/images/avatars/cedric-maalouf.jpg?v=2", alt: "Cedrid Maalouf" },
        name: "Cedrid Maalouf",
        role: "CEO, ET3Labs (managed Nare directly)",
        quote: "\"I had the pleasure of working with Nare, who joined our team as a UI/UX designer and quickly earned the trust and respect of everyone around her through her talent, attitude, and the quality of her work. She soon grew into the Lead Designer role, taking ownership of the creative direction across our app, web, and marketing materials. Building on a light existing structure, she shaped it into a strong, growing creative team; recruiting, onboarding, and mentoring talented designers along the way.\n\nNare brings a rare combination of creative talent and real leadership, and any team would be lucky to have her.\""
      },
      {
        avatar: { image: "assets/images/avatars/lama-zaher.jpg?v=2", alt: "Lama Zaher" },
        name: "Lama Zaher",
        role: "COO & CPO, ET3Labs (managed Nare directly)",
        quote: "\"I had the pleasure of working with Nare at ET3Labs, where she served as Creative Director and made a significant contribution to the growth of our company and creative unit. Throughout her time with us, she consistently demonstrated professionalism, creativity, and a strong commitment to delivering high-quality work. She played an important role in evolving our brand identity and improving our product UX and UI, adapting her approach as the company and team continued to grow.\nNare was recognised as a collaborative team player with excellent communication and managerial skills. She worked effectively across teams, built positive working relationships, and was always approachable and supportive. Her ability to collaborate with different functions helped ensure projects moved forward smoothly and successfully. She is reliable, dedicated, and a pleasure to work with. I have no doubt she would be a valuable asset to any organisation, and I would gladly recommend her.\""
      },
      {
        avatar: { image: "assets/images/avatars/mohammad-ali-elhussein.jpg?v=2", alt: "Mhmd Ali Elhussein" },
        name: "Mhmd Ali Elhussein",
        role: "Senior UI Designer, ET3Labs (reported to Nare directly)",
        quote: "\"I had the opportunity to work with Nare for three years at ET3 Labs, starting when I joined as a UI/UX Designer and eventually growing into a Senior UI/UX Designer. Throughout those years, Nare was not only my lead designer but also one of the people who had a significant impact on my professional growth. Her eye for detail, strong design thinking, and high standards consistently pushed me to improve my work and think beyond simply making things look good.\nWhat I appreciated most was her ability to guide and challenge the team while giving us the space to develop our own ideas and approaches. Her feedback was always thoughtful and helped me become more confident in making design decisions, communicating my ideas, and taking greater ownership of my work.\nI’m genuinely grateful for the time I spent working with Nare and for everything I learned from her along the way. She is a talented designer, a great mentor, and a strong team leader, and I would highly recommend working with her to anyone looking for a skilled and supportive design leader.\""
      }
    ]
  },

  /* ---- Connect ------------------------------------------------------- */
  connect: {
    title: "Let’s create great things!",
    subtitle: "Open to product and UX/UI design roles",
    actions: [
      { label: "nare.kosbekian@gmail.com", href: "mailto:nare.kosbekian@gmail.com", style: "cta" },
      { label: "LinkedIn", href: "https://www.linkedin.com/in/nare-kosbekian/", style: "secondary", social: "linkedinUrl" }
    ]
  },

  /* ---- Footer -------------------------------------------------------- */
  footer: {
    // Distinct from site.logoMark (the favicon/splash brand icon) — this is
    // just the footer's own small image next to the wordmark.
    mark: { image: "assets/brand/footer-avatar.webp?v=2", alt: "" },
    blurb: "Research-driven product designer uncovering insights that shape strategy and drive meaningful impact.",
    columns: [
      {
        heading: "Index",
        items: [
          { label: "Home",    href: "#top"     },
          { label: "Works",   href: "#work"    },
          { label: "About",   href: "#about"   },
          { label: "Let's Talk", href: "#connect" }
        ]
      },
      {
        heading: "Contact",
        items: [
          { label: "nare.kosbekian@gmail.com", href: "mailto:nare.kosbekian@gmail.com" },
          { label: "LinkedIn", href: "https://www.linkedin.com/in/nare-kosbekian/", social: "linkedinUrl" },
          { label: "Vancouver, BC" }   // no href = plain text
        ]
      }
    ]
  }
};
