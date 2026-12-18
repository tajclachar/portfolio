// All of the site's copy lives here, so updating the portfolio is mostly editing this file.

export const site = {
    name: "Taj Clachar",
    headline: "Data Engineer",
    location: "Boston, MA",
    tagline: "I build data pipelines that turn days of manual work into a single command.",
    intro: "I'm an M.S. Computer Science student at Northeastern and an analyst at Brown Brothers Harriman, where I automate reporting with Python and SQL. Before that I built the promo dashboards Wayfair's CMO read every morning, and automated finance reporting at MFS. Outside of work I shoot photos and video, and spend my time on fitness, music, and fashion.",
    description:
        "Taj Clachar is a data engineer and M.S. Computer Science student at Northeastern who builds tested, automated data pipelines in Python and SQL.",
    email: "tajclachar@gmail.com",
    github: "https://github.com/tajclachar",
    githubUser: "tajclachar",
    linkedin: "https://www.linkedin.com/in/tajclachar/",
    source: "https://github.com/tajclachar/portfolio",
};

export type Metric = { value: string; label: string; context: string };

export const metrics: Metric[] = [
    { value: "$20M", label: "budget reallocated", context: "from my cross-channel analysis at Wayfair" },
    { value: "3d → hrs", label: "report turnaround", context: "after automating POA reporting at BBH" },
    { value: "85k+", label: "transactions modeled", context: "in a tested, one-command pipeline" },
    { value: "4.0", label: "GPA", context: "M.S. Computer Science, Northeastern" },
];

export type Job = {
    company: string;
    role: string;
    dates: string;
    location: string;
    points: string[];
};

export const experience: Job[] = [
    {
        company: "Brown Brothers Harriman",
        role: "Analyst, Operations",
        dates: "Mar 2026 - Present",
        location: "Boston, MA",
        points: [
            "Automated monthly Power of Attorney reporting for 3 groups with a Python pipeline, cutting turnaround from up to 3 days to a few hours.",
            "Built a pipeline that rebuilds every client table for daily vote-rejection outreach from a single input, turning a multi-step manual task into one step.",
            "Compare 10,000+ lines of external vs. internal market data in SQL to catch true exceptions before they reach internal records.",
        ],
    },
    {
        company: "Wayfair",
        role: "Analyst Co-op, Marketing Strategy & Operations",
        dates: "Jul 2024 - Dec 2024",
        location: "Boston, MA",
        points: [
            "Built Tier 1 promo dashboards (SQL in BigQuery) tracking spend, revenue, and profit against targets, giving the CMO a read on every promo by 11 AM.",
            "Analyzed cross-channel marketing and consumer behavior data; the insights informed a $20M budget reallocation.",
            "Ran weekly budget collection for 20+ marketing teams and built a quarter- and year-over-year KPI dashboard for the Director of Strategy & Ops.",
        ],
    },
    {
        company: "MFS Investment Management",
        role: "Analyst Co-op, Finance",
        dates: "Jul 2023 - Dec 2023",
        location: "Boston, MA",
        points: [
            "Wrote PeopleSoft queries to maintain 15+ recurring finance reports.",
            "Built VBA macros that automated a 40+ step monthly data consolidation.",
        ],
    },
];

export type Project = {
    title: string;
    summary: string;
    stack: string[];
    highlight: string;
    links: { label: string; url: string }[];
};

export const projects: Project[] = [
    {
        title: "Pavement Coffeehouse Analytics",
        summary:
            "An end-to-end pipeline over 85k+ coffee shop transactions, with a synthetic-data generator so every result rebuilds with one command and no real business data is exposed.",
        stack: ["Python", "Polars", "scikit-learn", "Mlxtend", "pytest", "Quarto"],
        highlight: "Random Forest vs. naive baseline, market-basket lift up to 1.75",
        links: [
            { label: "Live report", url: "https://tajclachar.github.io/pavement-coffeehouse-analytics/" },
        ],
    },
    {
        title: "Is This Working?",
        summary:
            "A medication and mood journal CLI that compares mood on each medication vs. none, so you can actually see whether a med is working.",
        stack: ["Python", "pandas", "DuckDB", "pytest"],
        highlight: "42 tests, one of which caught a bug silently dropping days",
        links: [{ label: "Repo", url: "https://github.com/tajclachar/is-this-working" }],
    },
    {
        title: "Insta Unfollowers",
        summary:
            "A CLI that parses Instagram's data export and uses set logic to find who doesn't follow you back. No password needed.",
        stack: ["Python", "BeautifulSoup", "pipx"],
        highlight: "Installable with one pipx command",
        links: [{ label: "Repo", url: "https://github.com/tajclachar/insta-unfollowers" }],
    },
];

export const education = [
    {
        school: "Northeastern University, Khoury College of Computer Sciences",
        degree: "M.S. Computer Science",
        dates: "Expected Aug 2028",
        details: ["4.0 GPA", "Data Structures & Algorithms (C), Object-Oriented Design (Java), Discrete Structures"],
    },
    {
        school: "Northeastern University, D'Amore-McKim School of Business",
        degree: "B.S. Business Administration",
        dates: "Aug 2025",
        details: [
            "Concentrations in FinTech and Marketing Analytics, Minor in Data Science",
            "VP of Marketing & Recruitment, Phi Delta Theta: grew social following 37% and recruited the largest class in chapter history",
        ],
    },
];

export const techStack = [
    { label: "Languages", items: ["Python", "SQL", "R", "Java", "C"] },
    { label: "Data & ML", items: ["pandas", "Polars", "NumPy", "scikit-learn", "DuckDB"] },
    { label: "Platforms", items: ["Snowflake", "BigQuery", "Tableau", "Power BI", "Excel"] },
    { label: "Engineering", items: ["ETL pipelines", "pytest", "Git", "Automation"] },
];
