// Everything the site says about Abhigna, taken from the resume, LinkedIn profile and Husky 100 essay.
// Edit here; the pages read from this file.

export const contact = {
  email: "an14@uw.edu",
  linkedin: "https://www.linkedin.com/in/abhigna-cs",
  github: "https://github.com/4bh1gn4",
};

export type Entry = {
  org: string;
  role: string;
  when: string;
  where?: string;
  sketch: string;
  points: string[];
  note?: string; // a line in Abhigna's own words, from the essay
  tags?: string[];
  links?: { label: string; href: string }[];
};

export const work: Entry[] = [
  {
    org: "Washington Generators",
    role: "Software Engineer Intern",
    when: "Oct 2026 — Present",
    where: "Kent, WA",
    sketch: "generator",
    points: [
      "The only software engineer on the team.",
      "Developed and launched a Python MCP server so staff can query ServiceTitan directly through Claude.",
      "Engineered a campaign attribution engine that recommends lead sources for ServiceTitan jobs. It took over a teammate's weekly, day-long reassignment work and now saves them 5 hours a week.",
      "Building a full-stack procurement app to find the most cost-effective equipment options.",
    ],
    note: "Before I build anything, I learn someone's day: what they click, what they repeat, what they've done for so long they've forgotten how annoying it is.",
    tags: ["Python", "MCP", "Claude", "ServiceTitan"],
  },
  {
    org: "MCG Health",
    role: "Software Engineering Intern",
    when: "Jun 2026 — Aug 2026",
    where: "Seattle, WA",
    sketch: "clipboard",
    points: [
      "Modernized a clinical-guidelines API simulator by migrating it from deprecated Create React App to Vue 3 + TypeScript, adding support for 3 API versions across 11 content editions.",
      "Improved internal chatbot retrieval by tuning parameters and evaluating answers against ground-truth questions with RAGAS metrics, leaving a repeatable evaluation framework for future personas.",
      "Built an AI-assisted development harness with Claude Code and Codex agents that surfaces security vulnerabilities and code redundancy before human review.",
    ],
    tags: ["Vue 3", "TypeScript", "RAGAS", "Claude Code", "Codex"],
  },
  {
    org: "Synchtron",
    role: "Agent Framework Intern",
    when: "Sep 2025 — Feb 2026",
    where: "Remote",
    sketch: "agents",
    points: [
      "Designed a .NET factory that auto-generates audit manifests for AI agent runs, making failures easier to reproduce and diagnose for a 10+ engineer team.",
      "Extended the agent runtime with Python execution support, enabling multi-language agent development across the platform.",
    ],
    tags: [".NET", "C#", "Python", "AI agents"],
  },
  {
    org: "Games For Love",
    role: "Game Development Intern",
    when: "May 2025 — May 2026",
    sketch: "controller",
    points: [
      "Shipped 5+ accessible UI features shaped by direct user feedback, improving the experience for hospitalized children, on a 15+ member team.",
      "Built and debugged game features cross-functionally with structured GitHub workflows on a fast-moving team.",
    ],
    tags: ["Game dev", "Accessibility", "GitHub"],
  },
  {
    org: "iCode",
    role: "Coding Instructor",
    when: "Mar 2025 — Present",
    where: "Bellevue, WA",
    sketch: "chalkboard",
    points: [
      "Teach project-based Python, HTML/CSS and JavaScript to 30+ K–12 students across three curriculum tracks, with live coding demos and final project presentations.",
      "Doubled the standard curriculum pace to 2 lessons per session by redesigning lesson delivery, while keeping students engaged and on track.",
    ],
    note: "\u201CI'm not sure,\u201D I finally admit, turning her laptop towards us. \u201CLet's find out.\u201D",
    tags: ["Python", "JavaScript", "HTML/CSS", "SQL"],
  },
  {
    org: "Cledge",
    role: "Computer Science Intern",
    when: "Jul 2022 — Oct 2022",
    sketch: "mortarboard",
    points: [
      "Shaped feature direction for a college-counseling platform serving ~100 students by running 20+ user interviews and turning them into requirements.",
      "Prototyped 3+ features with a 15-member cross-functional team, contributing to a UW Dempsey Startup Competition win.",
    ],
    tags: ["User research", "Prototyping"],
  },
];

export const leadership: Entry[] = [
  {
    org: "Adobe",
    role: "Student Ambassador",
    when: "Sep 2026 — Present",
    where: "UW Bothell",
    sketch: "brush",
    points: [
      "Host Creative Cloud workshops and campus events that start from what students already know.",
      "Founding an Adobe club on campus to widen student access to design tools and workshops.",
    ],
    note: "The Desi club and the Roblox club may never have a reason to share a table, but they both need flyers. So does everyone who's ever said, \u201CI'm not really a design person.\u201D",
  },
];

export const research: Entry[] = [
  {
    org: "AI-Slop",
    role: "Cybersecurity Research Assistant · Community Data Science Collective",
    when: "Mar 2026 — Present",
    where: "UW Bothell",
    sketch: "bug",
    points: [
      "Investigating how AI-generated bug reports in open-source projects are fabricated, to find patterns and improve detection and prevention.",
      "Built a Python data pipeline that processes 20,000+ GitHub Advisory Database records, enabling large-scale pre/post-ChatGPT analysis.",
    ],
    tags: ["Python", "Data pipelines", "Open source", "Security"],
  },
  {
    org: "HealthMate",
    role: "HCI Research Assistant · IDEALAB",
    when: "Jan 2026 — Present",
    where: "UW Bothell",
    sketch: "phone",
    points: [
      "Developing an iOS health-management app for older adults, co-designed with 10+ participants across 2 sessions.",
      "Translated session findings into 6+ product and accessibility requirements that shaped the app's interaction design.",
      "Made the sessions themselves co-designed: personas became optional once participants made it clear they'd rather speak for themselves.",
    ],
    note: "My team is designing HealthMate, a health informatics app, with older adults rather than simply for them.",
    tags: ["Swift", "iOS", "Co-design", "Accessibility"],
  },
];

export const projects: Entry[] = [
  {
    org: "Tab Sniper",
    role: "Chrome extension · with Likitha Nanduri and Parikshith Venkataraghavan",
    when: "Apr 2025",
    sketch: "tabsniper",
    points: [
      "A Chrome extension, live on the Chrome Web Store, that stops doomscrolling by making distracting sites slower to reach than the urge lasts: friction, not a prison.",
      "Three kinds of block: simple bans, Watched sites that only cut you off once a quick check turns into a scroll hole, and super bans that take a random challenge and a 12-hour cool-off to remove.",
      "A focus timer, a 30-day stats view of attempts and top temptations, and settings that need a challenge to make easier but never to make stricter.",
      "A small window-shaped mascot that naps, gets smug when it catches you, and can be dragged and thrown. Everything stays on your device: no server, no account, no analytics.",
    ],
    tags: ["JavaScript", "Chrome Manifest V3", "HTML/CSS", "node:test"],
    links: [
      { label: "Chrome Web Store", href: "https://chromewebstore.google.com/detail/tab-sniper/ehdaobjgkeigecnmmdokmbkgkclnlgop" },
      { label: "GitHub", href: "https://github.com/lnanduri2005/Tab-Sniper-Extension" },
    ],
  },
  {
    org: "Dispatch",
    role: "Trip-planning web app · with Likitha Nanduri and Parikshith Venkataraghavan",
    when: "Apr 2026",
    sketch: "dispatch",
    points: [
      "Maps tell you how long a trip takes, not when to leave. Dispatch answers the question people actually care about: what time should I walk out the door?",
      "Combines drive time with real-world delays like airport security, customs, parking, school pickup lines, event crowds and personal buffers into one leave-by time.",
      "React + Vite frontend with a Flask backend that pulls routing from OpenRouteService and flight timing from AviationStack, with trip scenarios for flights, events, school pickup, commuting and carpools.",
    ],
    tags: ["React", "Vite", "Flask", "Python", "OpenRouteService", "AviationStack"],
    links: [{ label: "GitHub", href: "https://github.com/lnanduri2005/Dispatch" }],
  },
  {
    org: "Open Hospital",
    role: "Open-source contribution",
    when: "Open source",
    sketch: "hospital",
    points: [
      "Fixed translation loading across 600+ reports in 14 locales by moving files into language-specific directories, enabling automated localization.",
      "Shipped 3 maintainer-reviewed, merged PRs across the core, GUI and documentation repositories, with a legacy fallback for existing installations.",
    ],
    tags: ["Java", "Localization", "Open source"],
  },
  {
    org: "ThreatPulse",
    role: "Handshake × OpenAI Codex Hackathon",
    when: "Hackathon",
    sketch: "radar",
    points: [
      "Integrated Cloudflare Radar data across 7 API endpoints into a full-stack DDoS monitoring dashboard.",
      "Built a 27-feature ML pipeline that outputs next-hour DDoS risk probabilities and visualizes emerging threat patterns.",
    ],
    tags: ["Full stack", "Machine learning", "Cloudflare Radar", "Codex"],
  },
  {
    org: "This site",
    role: "Personal portfolio",
    when: "2026",
    sketch: "browser",
    points: [
      "Designed and built with Astro, with hand-drawn rough.js sketches generated at build time.",
      "Pip, the little blue guide, runs on a small custom physics loop: pick it up, throw it, or let it nap.",
    ],
    tags: ["Astro", "TypeScript", "rough.js", "SVG"],
  },
];

export const education = {
  school: "University of Washington Bothell",
  degree: "B.S. Computer Science and Software Engineering",
  minors: "Minors in Applied Mathematics and Data Science",
  when: "Sep 2024 — Jun 2028",
  gpa: "3.91",
  honors: ["Dean's List", "Presidential Volunteer Service Award"],
  languages: ["English", "Telugu"],
};

export const skills: { group: string; items: string[] }[] = [
  { group: "Languages", items: ["Java", "Python", "C++", "C#", "HTML/CSS", "JavaScript", "TypeScript", "SQL", "Swift"] },
  { group: "Frameworks & web", items: ["React", "Vue", "Node.js", "Flask", ".NET", "REST APIs", "OAuth 2.0"] },
  { group: "AI development", items: ["Claude Code", "Codex", "Copilot", "LightRAG", "RAGAS", "Skills & subagents", "MCP"] },
  { group: "Tools", items: ["Git", "GitHub", "AWS", "Azure DevOps", "CI/CD", "Jira", "Docker", "Datadog", "PostgreSQL", "VS Code", "Xcode"] },
];
