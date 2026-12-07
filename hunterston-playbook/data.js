// Content of the Hunterston Communication Playbook (Prepared for Eneus Energy).
// Period covered: 1 July 2025 to 30 October 2026, observed online conversation about the proposed Hunterston Data Centre in North Ayrshire.
window.PB = {
  meta: {
    title: "Hunterston Communication Playbook",
    lede: "An evidence-based operating guide for choosing audiences, media routes, platforms, voices, formats and learning signals for Eneus and the Hunterston Data Centre.",
    period: "1 July 2025 – 30 October 2026",
    checked: "Nov 2026",
    preparedFor: "Prepared for Eneus Energy",
  },

  needs: [
    { need: "Set account ownership, monitoring and publishing rules", tool: "Platform control", covers: "Ownership · monitoring · publishing", href: "#/basics/platform-control", icon: "shield" },
    { need: "Choose a route for a communication need", tool: "Territory playcards", covers: "Media outlets · platform roles", href: "#/", icon: "map" },
    { need: "Select an outlet, institution or partner", tool: "Carrier selection", covers: "Relevance · credibility · reach", href: "#/activation/carrier-selection", icon: "users" },
    { need: "Build the distribution route", tool: "Route builder", covers: "Source · platform · format · distribution", href: "#/activation/route-builder", icon: "route" },
    { need: "Check named examples and current options", tool: "Working directory", covers: "Outlets · journalists · institutions · creators", href: "#/directory", icon: "book" },
    { need: "Assign responsibilities and learning signals", tool: "Operating model", covers: "Ownership · validation · activation · learning", href: "#/operating-model", icon: "chart" },
  ],

  howTo: [
    { t: "Evidence-based and project-specific", d: "Grounded in observed Hunterston communication and designed only for this project, its geography and interest-based audiences." },
    { t: "Territory-led", d: "Start with the relevant territory, audience and geography. Then choose the outlet, intermediary, platform and format." },
    { t: "Shared guide for implementation", d: "Translates the approved strategy into clear choices about media, platforms, voices and formats. Eneus and its communication partners can use it as a shared reference to plan and adapt communications to each context." },
  ],

  territoryHowTo: [
    { t: "Start with the task", d: "Identify who must receive, test or act on the information—and where that audience sits." },
    { t: "Build the route", d: "Select the Eneus source, credible carrier, useful platforms and the format that best fits the task." },
    { t: "Activate and learn", d: "Use the trigger to decide when to act; use the signal to see whether the route worked." },
  ],
  commonDirection: "Start with audience, geography and decision. Anchor at an Eneus source; select the carrier; activate only useful platforms and formats; measure arrival and use.",
  selectorRule: "Choose the territory that best frames the task; then open its media and platform playcards before applying the Activation Rules.",

  platformControl: {
    title: "Own Every Account. Publish Only When Useful.",
    lede: "Create and secure every official account, even without publishing. Pursue verification where available; use each platform only as needed.",
    platforms: [
      { p: "Facebook", icon: "facebook", job: "Local reach", publish: "As needed", fmt: "Links, updates and video for local access and geo-targeted support. Comments require moderation." },
      { p: "LinkedIn", icon: "linkedin", job: "Business", publish: "As needed", fmt: "Jobs, suppliers and evidence for business, partners and professional stakeholders." },
      { p: "Instagram", icon: "instagram", job: "Visual proof", publish: "Selective", fmt: "Reels and carousels for original visual proof. Use geo-targeting selectively; comments require moderation." },
      { p: "X", icon: "x", job: "Media/policy", publish: "As needed", fmt: "Attributable updates for media and policy access—not a general debate venue." },
      { p: "YouTube", icon: "youtube", job: "Video library", publish: "As needed", fmt: "Briefings, explainers and recordings as reusable video evidence; embed from the site." },
      { p: "TikTok", icon: "tiktok", job: "Short-form", publish: "As needed", fmt: "Original vertical video only when Eneus has a defined audience need." },
    ],
    cue: "Facebook and Instagram carried most observed project social activity; volume does not equal priority.",
  },

  routeTerms: {
    title: "Separate Platform, Format and Distribution.",
    lede: "Use the terms consistently so agencies can select the route without mixing channels, formats and paid mechanisms.",
    cols: [
      { k: "Where", t: "Platform", q: "Where it appears", items: ["Eneus website", "Google Search", "Facebook / LinkedIn", "YouTube / Instagram", "Publisher website"], rule: "Choose by audience, geography and job." },
      { k: "What", t: "Format", q: "What the audience receives", items: ["Fact sheet or evidence page", "Earned or sponsored article", "Carousel / Reel / short video", "Briefing / Q&A / job listing"], rule: "Choose by evidence depth and action." },
      { k: "How", t: "Distribution", q: "How it reaches them", items: ["Organic publishing", "Earned media", "Direct email / partner route", "Paid search / social", "Native / programmatic"], rule: "Paid support only if Eneus chooses." },
    ],
    example: "Publisher website = platform · sponsored article = format · native placement = distribution mechanism.",
  },

  // tier: lead | support | cond | esc  (how readily the route should be used)
  territories: [
    {
      n: 1, slug: "local-identity", name: "Local Identity & Scale", job: "Local reference", icon: "map",
      summary: "Make current Port site information the reference point in the local media ecosystem.",
      task: "Site, location or local context", distJob: "Establish the local reference",
      media: {
        title: "Use proximity before scale.", sub: "Hunterston and North Ayrshire lead; wider Ayrshire is conditional.",
        job: "Make the current Port site record the default local reference. Reach is secondary to geographic fit and follow-through.",
        outlets: [
          { name: "Largs & Millport News", dir: "largs", why: "Hunterston coast; strongest observed local and project fit.", foot: "PRINT 1,425 avg/issue · WEB monthly figure not public", role: "Primary", tier: "lead", cond: "Site, place and process." },
          { name: "Ardrossan & Saltcoats Herald", dir: "ardrossan", why: "North Ayrshire planning, community and economic relevance.", foot: "PRINT 1,889 avg/issue · WEB est. 90.2k visits/mo*", role: "Secondary", tier: "support", cond: "Planning and local value." },
          { name: "Ayrshire Daily News", dir: "adn", why: "Wider Ayrshire speed and digital/social circulation.", foot: "DIGITAL · 158k followers · ~20m social views/mo**", role: "Conditional", tier: "cond", cond: "Separate editorial and paid." },
          { name: "Now Ayrshire Radio", dir: "nowayrshire", why: "Regional audio, interviews and local access.", foot: "DAB + WEB + APP · no public monthly audience", role: "Conditional", tier: "cond", cond: "Validate show and reach locally." },
        ],
        activate: "Site update, milestone or location question.", signal: "The current Eneus source is reused accurately.",
        sources: "Sources: ABC Jan–Dec 2025; *third-party traffic estimate, last full month, accessed Nov 2026; **publisher analytics, 3 Nov 2026. Validate before use.",
      },
      platforms: {
        title: "Use local discovery to return people to one current source.", sub: "Website first; social only where it improves local access or visual understanding.",
        job: "Own, secure and verify where available every official account, even when silent. Keep the complete record on Eneus-owned pages; use local platforms only to improve access or understanding.",
        rows: [
          { p: "Website + Search", icon: "web", job: "Hold and surface the current record.", fmt: "Project page · fact sheet · FAQ", omp: "Own site · monitor search · keep current" },
          { p: "Facebook", icon: "facebook", job: "Local reach and link discovery.", fmt: "Link card · short video · status/event", omp: "Own account · monitor · publish material updates" },
          { p: "Instagram", icon: "instagram", job: "Original visual proof.", fmt: "Carousel · Reel · Story highlight", omp: "Own account · monitor · publish selectively" },
          { p: "YouTube", icon: "youtube", job: "Reusable searchable evidence.", fmt: "2–4 min explainer · site walk-through", omp: "Own account · monitor · publish as needed" },
        ],
        note: { label: "Optional", text: "A clearly labelled publisher-native article only if Eneus chooses and it returns readers to the current source." },
        cue: "Database — Facebook 100 current-project records; Instagram 81; YouTube 3. Ofcom 2026: Facebook 44% for news in Scotland.",
        bars: { title: "Current-project records", data: [["Facebook", 100], ["Instagram", 81], ["YouTube", 3]] },
      },
    },
    {
      n: 2, slug: "trust-process", name: "Trust & Process", job: "Traceable process", icon: "shield",
      summary: "Make updates and decisions easy to find, follow and revisit.",
      task: "Consultation, updates or decisions", distJob: "Maintain a traceable record",
      media: {
        title: "Choose outlets that can follow the process—not only announce it.", sub: "Local continuity and correction behaviour matter more than national reach.",
        job: "Make dates, questions, responses and decisions easy to revisit through outlets that understand the local process.",
        outlets: [
          { name: "Largs & Millport News", dir: "largs", why: "Highest observed local consultation and information coverage.", foot: "PRINT 1,425 avg/issue · WEB monthly figure not public", role: "Primary", tier: "lead", cond: "Dated questions and decisions." },
          { name: "Ardrossan & Saltcoats Herald", dir: "ardrossan", why: "North Ayrshire process and council relevance.", foot: "PRINT 1,889 avg/issue · WEB est. 90.2k visits/mo*", role: "Secondary", tier: "support", cond: "Planning follow-through." },
          { name: "Ayrshire Daily News", dir: "adn", why: "Fast wider-Ayrshire digital updates.", foot: "DIGITAL · 158k followers · ~20m views/mo**", role: "Conditional", tier: "cond", cond: "Only material regional change." },
          { name: "BBC Scotland / STV News", dir: "bbc", why: "National public-interest escalation.", foot: "BBC 1.2m weekly iPlayer accounts · STV 60m+ digital views/mo", role: "Only", tier: "esc", cond: "A material decision or process failure." },
        ],
        warn: { label: "Keep separate", text: "Newsletters, public notices and email lists are distribution routes—not equivalent editorial outlets." },
        sources: "Sources: ABC 2025; *third-party traffic estimate, Nov 2026; **publisher analytics, 3 Nov 2026; BBC/Ofcom 2025–26; STV H1 2026.",
      },
      platforms: {
        title: "Make the process searchable, dated and easy to revisit.", sub: "The platform choice should preserve the record after an event or announcement.",
        job: "Own, secure and verify where available every official account, even when silent. The website owns the status; alerts and media routes return users to the dated record.",
        rows: [
          { p: "Website + Search", icon: "web", job: "Maintain an inspectable record.", fmt: "Status log · Q&A · feedback→decision table", omp: "Own site · monitor search · update dated record" },
          { p: "Email", icon: "email", job: "Alert affected participants.", fmt: "Change alert · linked digest", omp: "Own list · monitor delivery/replies · send on material change" },
          { p: "Facebook", icon: "facebook", job: "Local access to the record.", fmt: "Source-linked update · event/decision card", omp: "Own account · monitor · publish material updates" },
          { p: "X", icon: "x", job: "Attributable status for media/policy.", fmt: "Source-linked post · short thread", omp: "Own account · monitor · publish material decisions only" },
        ],
        note: { label: "Publisher website", text: "Earned coverage should link to the record; request factual correction or update when status changes." },
        cue: "Consultation/trust records — X 271; Facebook 176; LinkedIn 78. Volume describes conversation; it does not set priority.",
        bars: { title: "Consultation / trust records", data: [["X", 271], ["Facebook", 176], ["LinkedIn", 78]] },
      },
    },
    {
      n: 3, slug: "biodiversity-technical", name: "Biodiversity & Technical Impacts", job: "Evidence by depth", icon: "leaf",
      summary: "Match outlet, validator and format to the maturity and complexity of the evidence.",
      task: "Environmental or technical evidence", distJob: "Match depth to evidence maturity",
      media: {
        title: "Match the outlet to the maturity and consequence of the evidence.", sub: "Local impacts, national scrutiny and specialist infrastructure questions require different editorial routes.",
        job: "Select the outlet only after the evidence is document-ready; higher reach requires a higher standard of proof and expert access.",
        outlets: [
          { name: "Local press", dir: "largs", why: "Site-specific biodiversity, landscape and planning relevance.", foot: "PRINT avg/issue: Largs 1,425 · Ardrossan 1,889", role: "Primary", tier: "lead", cond: "Local effect and current evidence." },
          { name: "Herald / Scotsman", dir: "herald", why: "Scottish environment, planning, energy and policy scrutiny.", foot: "PRINT avg/issue: Herald 11,278 · Scotsman 6,242*", role: "Evidence-rich", tier: "support", cond: "Validate current reporter." },
          { name: "BBC Scotland / STV News", dir: "bbc", why: "Visible impacts and high public-interest milestones.", foot: "BBC Online 78% monthly** · STV News 60m+ views/mo", role: "Escalate", tier: "esc", cond: "Only when consequence is material." },
          { name: "Investigative / specialist", dir: "national", why: "The Ferret: documents. DCD / Computer Weekly: infrastructure.", foot: "FERRET 500k reads/year + 5k newsletter/week · DCD 1m+ community", role: "Document-ready", tier: "cond", cond: "Match angle precisely." },
        ],
        warn: { label: "Do not use", text: "One media list for every impact: local evidence, public-interest consequence and sector mechanics are different jobs." },
        sources: "Sources: ABC 2025; *Scotsman H1 2025; **BBC/Ofcom Mar 2026; STV H1 2026; ***Ferret 2024; DCD; project database.",
      },
      platforms: {
        title: "Let the format show what is known, pending and attributable.", sub: "Technical confidence should rise with the evidence—not with platform reach.",
        job: "Own, secure and verify where available every official account, even when silent. The evidence hub holds the source; other platforms translate only what current evidence supports.",
        rows: [
          { p: "Evidence hub + Search", icon: "hub", job: "Hold and surface the technical record.", fmt: "Evidence register · summary · full report", omp: "Own hub · monitor search/questions · publish by maturity" },
          { p: "LinkedIn", icon: "linkedin", job: "Reach professional and institutional audiences.", fmt: "Document carousel · expert note · source link", omp: "Own account · monitor · publish at filing/milestone" },
          { p: "YouTube", icon: "youtube", job: "Explain methods and visible evidence.", fmt: "Expert explainer · briefing recording", omp: "Own account · monitor · publish as needed" },
          { p: "Instagram", icon: "instagram", job: "Make site evidence legible—not persuasive filler.", fmt: "Annotated carousel · short field clip", omp: "Own account · monitor · publish selectively" },
        ],
        note: { label: "Optional paid support", text: "Search, social or publisher-native distribution only for a defined evidence need and a current destination." },
        cue: "Technical records — X 803; LinkedIn 314; Facebook 299; Instagram 152; YouTube 35. These are conversation signals, not priorities.",
        bars: { title: "Technical records", data: [["X", 803], ["LinkedIn", 314], ["Facebook", 299], ["Instagram", 152], ["YouTube", 35]] },
      },
    },
    {
      n: 4, slug: "national-policy", name: "National Policy Frame", job: "Project boundary", icon: "landmark",
      summary: "Use national and policy routes only when Hunterston enters the wider debate.",
      task: "Scottish policy or sector debate", distJob: "Protect the project boundary",
      media: {
        title: "Use national reach only when Hunterston enters the wider debate.", sub: "Every engagement should preserve the boundary between project evidence and Scottish policy.",
        job: "Choose national, investigative or specialist media by the question they can answer—not as interchangeable routes to visibility.",
        outlets: [
          { name: "BBC Scotland + STV News", dir: "bbc", why: "Scotland-wide public-interest and broadcast reach.", foot: "BBC Online 78% monthly* · STV News 60m+ views/mo", role: "Material", tier: "esc", cond: "National relevance only." },
          { name: "The Herald + The Scotsman", dir: "herald", why: "Policy, environment, business and planning analysis.", foot: "PRINT avg/issue 11,278 / 6,242** · WEB 2.9m / 2.6m users/mo***", role: "Analysis", tier: "support", cond: "Expect scrutiny and source checks." },
          { name: "The National + The Ferret", dir: "national", why: "High issue relevance, campaigning context and investigation.", foot: "NATIONAL 11k digital subs · FERRET 500k reads/year + 5k newsletter/week", role: "High scrutiny", tier: "cond", cond: "Monitor; engage document-ready." },
          { name: "DCD + Computer Weekly + ITPro", dir: "dcd", why: "Data-centre, infrastructure and IT decision audiences.", foot: "DCD 1m+ community · CW 200k weekly subs · ITPro 468k users/mo", role: "Sector only", tier: "cond", cond: "No local community substitution." },
        ],
        warn: { label: "Note", text: "The National and The Ferret are not routine amplification routes; relevance is high, but so is the evidence and scrutiny threshold." },
        sources: "Sources: *BBC/Ofcom Mar 2026; STV H1 2026; **ABC/H1 2025; ***Ipsos Iris May–Aug 2026; publisher data.",
      },
      platforms: {
        title: "Keep the project boundary visible on every platform.", sub: "National policy communication should clarify responsibility—not turn Eneus into the sector’s spokesperson.",
        job: "Own and secure every official account; verify where available, even if silent. Anchor policy interventions in a dated Hunterston brief.",
        rows: [
          { p: "Website + Search", icon: "web", job: "Hold the bounded project position.", fmt: "Fact brief · policy→project table · sources", omp: "Own site · monitor search · update on material change" },
          { p: "LinkedIn", icon: "linkedin", job: "Reach policy, business and sector audiences.", fmt: "Document post · executive note · source link", omp: "Own account · monitor · publish selectively" },
          { p: "X", icon: "x", job: "Provide attributable access for media/policy.", fmt: "Source-linked update · correction thread", omp: "Own account · monitor · publish only on demand" },
          { p: "Direct briefing / Email", icon: "email", job: "Give decision audiences usable context.", fmt: "One-page brief · source pack · expert access", omp: "Own list/material · track recipients · send selectively" },
        ],
        note: { label: "Publisher and broadcast formats", text: "Use interviews, briefings or earned articles only when a national question materially affects Hunterston." },
        cue: "Policy records — X 1,392; LinkedIn 465. X had only 18 current-project records: high monitoring value, low routine local value.",
        bars: { title: "Policy records", data: [["X", 1392], ["LinkedIn", 465], ["X (current project)", 18]] },
      },
    },
    {
      n: 5, slug: "economic-value", name: "Economic Value", job: "Participation route", icon: "pound",
      summary: "Move suppliers and workers from awareness to a real opportunity or next step.",
      task: "Jobs, suppliers, skills or local value", distJob: "Connect interest to a live next step",
      media: {
        title: "Use media only when there is a real participation route.", sub: "Economic communication should help suppliers, workers and partners act—not simply notice.",
        job: "Choose outlets by the audience that can use the opportunity and the next step available at the time of publication.",
        outlets: [
          { name: "Local press", dir: "largs", why: "North Ayrshire jobs, supplier and skills relevance.", foot: "LARGS 1,425 · ARDROSSAN 1,889", role: "Live", tier: "lead", cond: "Local opportunity or verified result." },
          { name: "Ayrshire Daily News / Now Ayrshire Radio", dir: "adn", why: "Wider regional discovery and interview access.", foot: "158k followers · ~20m social views/mo* · DAB/WEB/APP", role: "Regional", tier: "support", cond: "Validate audience and format." },
          { name: "Scottish Construction Now", dir: "scn", why: "Contractors, engineers, developers and public sector.", foot: "140k web visits/mo · 12.9k daily-newsletter subs*", role: "Trade", tier: "support", cond: "Packages, tenders and delivery." },
          { name: "Energy Voice", dir: "energyvoice", why: "Energy, grid and infrastructure decision audiences.", foot: "30k+ readers/mo · 17k weekday-newsletter subs*", role: "Sector", tier: "cond", cond: "Only when energy angle is material." },
        ],
        warn: { label: "Note", text: "Chamber, college and procurement portals are partner or conversion channels—not independent editorial validation." },
        sources: "Sources: ABC 2025; *publisher-reported 2026; project database. Paid/native options are optional only if Eneus chooses.",
      },
      platforms: {
        title: "Move economic interest to a live opportunity or next step.", sub: "Every platform should connect directly to a supplier, employment, skills or reporting destination.",
        job: "Own, secure and verify where available every official account, even when silent. Publish only actionable opportunities and distinguish projected, targeted, contracted and delivered value.",
        rows: [
          { p: "Supplier / jobs pages", icon: "jobs", job: "Convert interest into qualified action.", fmt: "Package page · role listing · registration", omp: "Own destination · monitor demand · publish live routes only" },
          { p: "LinkedIn", icon: "linkedin", job: "Reach suppliers, partners and professionals.", fmt: "Document post · job · supplier call · result", omp: "Own account · monitor · publish around live opportunities" },
          { p: "Email", icon: "email", job: "Reach registered or partner audiences directly.", fmt: "Opportunity alert · deadline reminder · result", omp: "Own list · monitor response · send by segment" },
          { p: "Facebook", icon: "facebook", job: "Extend local discovery.", fmt: "Source-linked opportunity card · short video", omp: "Own account · monitor · publish when locally relevant" },
        ],
        note: { label: "Paid search", text: "Use only while a live opportunity exists. Trade newsletter / native: optional, clearly labelled and linked to the action page." },
        cue: "Economic records — LinkedIn 114; X 107; Facebook 43. Actionability—not raw volume—sets the priority.",
        bars: { title: "Economic records", data: [["LinkedIn", 114], ["X", 107], ["Facebook", 43]] },
      },
    },
  ],

  activation: {
    system: {
      title: "Use One Activation System Across Every Territory.", lede: "Use it after the territory defines the audience, geography and communication task.",
      job: "Choose who can carry the information, manage the relationship, select the route and preserve a clear return to the Eneus source.",
      steps: [
        { t: "Select the carrier", controls: "Media, journalist, institution, expert or partner fit.", when: "A third party can add access, scrutiny, remit or action.", out: "Named carrier and selection rationale.", href: "#/activation/carrier-selection" },
        { t: "Manage the relationship", controls: "Purpose, owner, materials, independence and follow-up.", when: "Eneus or an agency engages an external carrier.", out: "Agreed contact route and current source pack.", href: "#/activation/relationships" },
        { t: "Route the content", controls: "Platform, format and distribution mechanism.", when: "The audience and destination are known.", out: "Channel plan with controls and learning signal.", href: "#/activation/route-builder" },
        { t: "Revalidate and learn", controls: "Role, assignment, availability, reach and accurate reuse.", when: "Before activation and after material change.", out: "Updated status, correction or route decision.", href: "#/operating-model" },
      ],
      use: "Apply this system to any of the five territories; the territory defines the task and this section defines the route. Local validation remains required before activation.",
    },
    relationships: {
      title: "Manage the relationship as carefully as the selection.", lede: "A relevant carrier is useful only when the engagement has a clear purpose, current evidence and defined boundaries.",
      rule: "For every external relationship, name the objective, Eneus owner, agency lead, source pack, independence boundary, follow-up and correction route.",
      stages: [
        { t: "Define purpose", q: "What should this carrier help the audience understand, test or do?", mat: "One-sentence engagement objective", ctrl: "No outreach without a territory and audience job." },
        { t: "Prepare", q: "What current evidence and access can Eneus support?", mat: "Dated source pack · spokesperson · Q&A", ctrl: "State evidence limits and unavailable claims." },
        { t: "Engage", q: "Who contacts whom, through which route and under what terms?", mat: "Named owner · contact record · disclosure", ctrl: "Respect editorial independence and institutional remit." },
        { t: "Follow up", q: "What needs updating, correcting or recording?", mat: "Response log · correction · next step", ctrl: "Revalidate assignment, willingness and status." },
      ],
      statuses: ["Prospect", "Validated", "Active", "Monitor", "Pause"],
      signal: "Accurate reuse, resolved questions, useful referrals and maintained access—not favourable coverage.",
    },
    carrier: {
      title: "Choose the carrier by route quality—not audience size alone.", lede: "A named outlet, voice or institution becomes eligible for activation only after it passes a transparent selection test.",
      gate: ["You have the right person, and they still have this role", "There is an up-to-date Eneus page to link to", "Someone is ready to answer questions and fix mistakes", "The local team has confirmed they are available"],
      criteria: [
        { c: "Decision relevance", w: 25, q: "Can this carrier reach someone who must decide, test or act?", cls: ["Primary", "Not relevant"] },
        { c: "Audience + geographic fit", w: 20, q: "Does its remit or footprint match the geography or decision audience?", cls: ["Local", "Regional", "National"] },
        { c: "Topic + evidence depth", w: 20, q: "Can this carrier handle the evidence and scrutiny required?", cls: ["General", "Specialist", "Formal"] },
        { c: "Observed record", w: 15, q: "What has it covered or carried; with what orientation and accuracy?", cls: ["Engage", "Monitor"] },
        { c: "Access + correction", w: 10, q: "Is there a current contact, usable format and correction or follow-up pathway?", cls: ["Ready", "Validate"] },
        { c: "Qualified reach", w: 10, q: "What credible evidence of access, remit or reach is available?", cls: ["High", "Medium", "Niche"] },
      ],
      outputs: [["Primary", "lead"], ["Conditional", "cond"], ["Monitor", "support"], ["Do not use", "esc"]],
      evidence: "Evidence: approved recommendations; project database; ABC / Ofcom / publisher metrics; local agency validation.",
    },
    route: {
      title: "Select the route before selecting the content format.", lede: "Platforms, formats and distribution mechanisms are different decisions.",
      rule: "Every route must name the audience, source, platform job, native format, distribution mechanism, control and learning signal.",
      steps: [
        { t: "Source", ask: "Is it current and attributable?", opts: "Project page · evidence hub · status log · action page", ctrl: "Owner · date · version · correction route" },
        { t: "Platform", ask: "Where does the audience already act?", opts: "Website · Search · Facebook · LinkedIn · publisher site", ctrl: "Own account · monitor · publish only as needed" },
        { t: "Format", ask: "What helps them understand or act?", opts: "Fact sheet · article · carousel · video · briefing · listing", ctrl: "Native to platform; evidence limits retained" },
        { t: "Distribution", ask: "How should it reach them?", opts: "Organic · earned · direct · paid search · native · programmatic", ctrl: "Paid only if Eneus chooses and destination is live" },
        { t: "Learning", ask: "Did the right audience arrive or act?", opts: "Source visits · downloads · registrations · accurate reuse", ctrl: "Qualified action beats impressions alone" },
      ],
      gate: "Reach is useful only after the route passes the source, audience, format and control gates.",
      use: "Use for every material communication requirement. Adapt the route to the territory; do not prescribe campaign messaging.",
    },
  },

  operating: {
    title: "Use the route before the calendar.", lede: "A light operating model for Eneus and any communication partner using this playbook.",
    chain: ["Source", "Route", "Activate", "Monitor", "Learn"],
    sequence: [
      { who: "Eneus", t: "Eneus owns the source", d: "Identify the material update, evidence or decision; maintain the official source; approve factual and technical content." },
      { who: "Agency", t: "Agency selects the route", d: "Map audience and geography; select outlet, intermediary, platform, format and any organic or paid support." },
      { who: "Local partner", t: "Local validation + activation", d: "Validate named media and voices locally; execute, moderate, monitor and escalate under agreed rules." },
    ],
    signals: [
      { t: "Account control", d: "Eneus owns official handles across relevant platforms; ownership does not require publication." },
      { t: "Source use", d: "The intended audience reaches the current source or next step." },
      { t: "Accurate reuse", d: "Media and intermediaries retain the date, status, source and limits." },
      { t: "Qualified action", d: "Registrations, downloads, relevant enquiries and referrals matter more than raw reach." },
    ],
    evidence: "Evidence base: approved recommendations, diagnostic report, classified database and public role/coverage review. Revalidate named examples before activation.",
  },

  // ---------- Working directory ----------
  directoryRules: {
    outlet: { local: "Circulation, users, followers and views are different measures. Keep the source and date attached; validate commercial claims before buying.",
      scottish: "Reach does not imply suitability. Match the outlet to the question, expected scrutiny and evidence package; validate current reporter or desk.",
      specialist: "A specialist outlet should receive a specialist angle, a source-ready evidence package and access to the responsible expert—not a generic project release." },
    journalist: "Before any approach, the local agency should confirm current assignment, relationship context, availability and preferred contact route. Inclusion does not imply endorsement or willingness.",
    institution: "Before engagement, a local agency should confirm current remit, relationship context, spokesperson availability and preferred contact route. Participation, quotation or information-sharing never implies support.",
    creator: "Before any approach, a local agency must verify identity, representation, audience geography, recent performance, availability, rates, brand safety and preferred contact route. Creators are for distribution—not validation; paid or organic use requires a defined format, disclosure, moderation and route back to Eneus’s source.",
  },
  directory: [
    // outlets · local & regional
    { id: "largs", type: "outlet", scope: "Local & regional", name: "Largs & Millport News", channels: "Weekly print + web · X 4k", footprint: "PRINT 1,425 avg/issue · DIGITAL no current public monthly figure", when: "Primary Hunterston-coast route; strongest observed local/project fit.", terr: [1, 2, 3, 5], src: "ABC 2025" },
    { id: "ardrossan", type: "outlet", scope: "Local & regional", name: "Ardrossan & Saltcoats Herald", channels: "Weekly print + web · X 7k", footprint: "PRINT 1,889 avg/issue · WEB est. 90.2k visits + 32.9k unique/mo", when: "North Ayrshire planning, community and local-value coverage.", terr: [1, 2, 3, 5], src: "ABC 2025; traffic estimate, Nov 2026" },
    { id: "adn", type: "outlet", scope: "Local & regional", name: "Ayrshire Daily News", channels: "Digital-only · Facebook 158.2k", footprint: "~20m social views/mo · 131m content views YTD", when: "Fast wider-Ayrshire reach; separate editorial from advertorial/native.", terr: [1, 2, 5], src: "Publisher analytics, 3 Nov 2026" },
    { id: "nowayrshire", type: "outlet", scope: "Local & regional", name: "Now Ayrshire Radio", channels: "DAB + web/app · Facebook 18.5k · Instagram 1.2k", footprint: "No public audited monthly audience or RAJAR figure", when: "Interviews and regional audio; validate programme, timing and reach.", terr: [1, 5], src: "Public social profiles, Nov 2026" },
    { id: "irvine", type: "outlet", scope: "Local & regional", name: "Irvine Times / Ayrshire Post", channels: "Print + online · X @IrvineTimes / @Ayrshire_Live", footprint: "Irvine WEB est. 42.5k visits + 24.4k unique/mo · print ABC unavailable", when: "Conditional: use only when geography extends to Irvine or South Ayrshire.", terr: [], src: "Traffic estimate, Nov 2026" },
    // outlets · Scottish
    { id: "bbc", type: "outlet", scope: "Scottish", name: "BBC Scotland", channels: "TV/radio/web · YouTube 215k", footprint: "80% weekly all services · 78% online monthly · 1.2m iPlayer active accounts/week", when: "Material public-interest milestone; broadest Scottish public-service reach.", terr: [2, 3, 4], src: "BBC/Ofcom, checked Nov 2026" },
    { id: "stv", type: "outlet", scope: "Scottish", name: "STV News", channels: "TV/web · X 568k · TikTok 172k", footprint: "3.3m people/mo STV + Player · 60m+ STV News digital views/mo", when: "High-reach public-interest developments and broadcast-ready evidence.", terr: [2, 3, 4], src: "STV H1 2026" },
    { id: "herald", type: "outlet", scope: "Scottish", name: "The Herald", channels: "Print/web/app · X 123k · Instagram 84.7k", footprint: "PRINT 11,278/issue · DIGITAL 2.9m unique users + 6.5m pageviews/mo · 16.5k subs", when: "Environment, energy, business and policy scrutiny; expect challenge.", terr: [3, 4], src: "ABC; Newsquest; Ipsos Iris" },
    { id: "scotsman", type: "outlet", scope: "Scottish", name: "The Scotsman", channels: "Print/web/app · X 181.5k · Instagram 31.3k", footprint: "PRINT 6,242/issue · DIGITAL 2.6m unique users + 7.3m minutes/mo (May 2026)", when: "Policy and national analysis; current assignment must be checked.", terr: [3, 4], src: "ABC; Ipsos Iris" },
    { id: "national", type: "outlet", scope: "Scottish", name: "The National / The Ferret", channels: "National: Instagram 549k · X 167k / Ferret: LinkedIn 1.9k", footprint: "National 11k digital subs · Ferret 500k reads/year + 5k newsletter recipients/week", when: "High relevance/high scrutiny; engage only with document-ready evidence.", terr: [3, 4], src: "Publisher data; Ferret 2024" },
    // outlets · specialist & economic
    { id: "dcd", type: "outlet", scope: "Specialist & economic", name: "DatacenterDynamics", channels: "Digital B2B/events · LinkedIn 94.6k", footprint: "1m+ professional community · 20k event attendees/year", when: "Data-centre investment, power, planning and infrastructure milestones.", terr: [3, 4], src: "Publisher pages, Nov 2026" },
    { id: "cw", type: "outlet", scope: "Specialist & economic", name: "Computer Weekly", channels: "Web/magazine · LinkedIn 10.7k", footprint: "200k weekly digital-magazine subs · 309k pageviews/mo", when: "Enterprise technology, infrastructure, policy and document-led analysis.", terr: [3, 4], src: "Informa TechTarget media kit" },
    { id: "itpro", type: "outlet", scope: "Specialist & economic", name: "ITPro", channels: "Digital/podcast · X 24.5k · YouTube 964", footprint: "468k global users/mo · 90k daily-newsletter readers", when: "CIO/CTO implications; technology/business angle only.", terr: [4], src: "Publisher pages, Nov 2026" },
    { id: "scn", type: "outlet", scope: "Specialist & economic", name: "Scottish Construction Now", channels: "Web/newsletter · LinkedIn 35.6k", footprint: "140k website visits/mo · 12.9k daily-newsletter subscribers", when: "Live work packages, tenders, contractors and delivery milestones.", terr: [5], src: "Publisher-reported 2026" },
    { id: "energyvoice", type: "outlet", scope: "Specialist & economic", name: "Energy Voice", channels: "Digital/newsletter · LinkedIn 121.6k", footprint: "30k+ readers/mo · 17k weekday-newsletter subscribers", when: "Grid, power and energy-transition relevance when technically material.", terr: [5], src: "Publisher-reported 2026" },
    // journalists
    { id: "j-local", type: "journalist", scope: "Local", name: "Calum Corral · Evan Warrander", links: [["Calum Corral", "https://uk.linkedin.com/in/calum-corral-11101b69"], ["Evan Warrander", "https://www.nowayrshireradio.co.uk/members/evan-warrander/"]], channels: "Largs & Millport Weekly News / Now Ayrshire Radio", footprint: "North Ayrshire / Ayrshire; direct Hunterston and local-process coverage.", when: "Use for material local updates; confirm the live assignment and contact route locally.", terr: [1, 2, 5] },
    { id: "j-policy", type: "journalist", scope: "Environment · Policy", name: "Vicky Allan · Rachel Amery", links: [["Vicky Allan", "https://uk.linkedin.com/in/vicky-allan-22b8a942"], ["Rachel Amery", "https://www.scotsman.com/author/rachel-amery"]], channels: "The Herald / The Scotsman", footprint: "Environment/energy and Holyrood policy. Scrutiny and policy news.", when: "Use for evidence-led environment, energy or Holyrood developments—not routine updates.", terr: [3, 4] },
    { id: "j-broadcast", type: "journalist", scope: "Broadcast", name: "Lewis Michie · Kevin Scott", links: [["Lewis Michie", "https://news.stv.tv/author/lewis-michie"], ["Kevin Scott", "https://news.stv.tv/author/kevin-scott"]], channels: "STV News", footprint: "Scottish broadcast coverage of the data-centre debate; public-interest explainer.", when: "Use for material, visual developments with a clear national angle; confirm who currently holds the assignment.", terr: [3, 4] },
    { id: "j-sector", type: "journalist", scope: "Investigative · Sector", name: "Paul Dobson / Jamie Mann · Matthew Gooding · Antony Adshead", links: [["Paul Dobson", "https://www.theferret.scot/author/paul-dobson-2/"], ["Jamie Mann", "https://www.theferret.scot/author/jamie/"], ["Matthew Gooding", "https://www.datacenterdynamics.com/en/news/?profile=matthew-gooding&term=uk-and-ireland"], ["Antony Adshead", "https://uk.linkedin.com/in/antony-adshead-84bb337"]], channels: "The Ferret / DatacenterDynamics / Computer Weekly", footprint: "Investigative plus data-centre specialist. Scrutiny-led / industry-data.", when: "Use only for documented investigative or sector developments; match the angle precisely.", terr: [3, 4] },
    // institutions
    { id: "i-cc", type: "institution", scope: "Local context", name: "West Kilbride + Fairlie Community Councils", channels: "Facebook and email", footprint: "No reliable public follower count.", when: "Facebook and email are the practical local routes. Use for place questions—never as implied support.", terr: [] },
    { id: "i-nac", type: "institution", scope: "Process", name: "North Ayrshire Council / planning channels", channels: "Corporate social · X · LinkedIn", footprint: "Corporate social audience ~64k; X 24.5k; LinkedIn 10.7k.", when: "Use official records; Eneus does not speak for the authority.", terr: [] },
    { id: "i-sepa", type: "institution", scope: "Technical remit", name: "SEPA + NatureScot", channels: "LinkedIn", footprint: "SEPA LinkedIn 31.3k; NatureScot LinkedIn 33.6k.", when: "Reference only published evidence within their formal remit.", terr: [] },
    { id: "i-chamber", type: "institution", scope: "System + action", name: "Grid / water bodies + Ayrshire Chamber / College", channels: "LinkedIn · X", footprint: "Chamber LinkedIn 6.3k; College LinkedIn 5.7k / X 9.9k.", when: "Use for live supplier, skills or employment routes.", terr: [] },
    // creators
    { id: "c-youmans", type: "creator", scope: "Location film", name: "Mikey Youmans", links: [["Mikey Youmans", "https://www.instagram.com/mikey_youmans/"]], channels: "Instagram ~111k · TikTok ~60k", footprint: "Instagram ~111k · TikTok ~60k", when: "Optional original location film, paid or organic; high reach, but not a technical or community validator.", terr: [] },
    { id: "c-lawlor", type: "creator", scope: "Place discovery", name: "Chris Lawlor", links: [["Chris Lawlor", "https://www.instagram.com/chrispaullawlor/"]], channels: "Instagram 1.01m · TikTok 399k · YouTube 63.4k", footprint: "Instagram 1.01m · TikTok 399k · YouTube 63.4k", when: "Short-form place discovery or access format only when the location story is visually useful.", terr: [] },
    { id: "c-johncock", type: "creator", scope: "Heritage & place", name: "Graeme Johncock / Scotland’s Stories", links: [["Graeme Johncock", "https://uk.linkedin.com/in/graeme-johncock-6ab95b97"], ["Scotland’s Stories", "https://scotlands-stories.com/"]], channels: "Instagram ~199k · storyteller, author and tour guide", footprint: "Instagram ~199k", when: "Heritage and place context where genuinely relevant; avoid forcing infrastructure into travel content.", terr: [] },
    { id: "c-uncovered", type: "creator", scope: "Place & heritage", name: "Scotland Uncovered · TravelTwo", links: [["Scotland Uncovered", "https://linktr.ee/scotlanduncovered"], ["TravelTwo", "https://www.instagram.com/traveltwo_/"]], channels: "Scotland Uncovered: TikTok ~637k · TravelTwo: Instagram ~691k", footprint: "TikTok ~637k · Instagram ~691k", when: "Optional place, heritage or responsible-access formats; verify Scotland / UK audience concentration before selection.", terr: [] },
  ],
};
