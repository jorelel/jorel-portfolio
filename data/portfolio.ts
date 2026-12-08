// All site content lives here — edit this file to update the portfolio.

export const profile = {
  name: "Jorel F. Metal",
  firstName: "JOREL",
  title: "BS Information Technology · University of the East – Manila",
  location: "Quezon City, Philippines",
  email: "jorelmetal123@gmail.com",
  phone: "+63 976 328 2646",
  phoneHref: "+639763282646",
  github: "https://github.com/jorelel",
  githubLabel: "github.com/jorelel",
  goal: "a cloud computing or cybersecurity internship",
};

export const stats = [
  { value: "5", label: "Certificates earned" },
  { value: "3", label: "Full-stack systems built" },
  { value: "11,500+", label: "Books served by our thesis system" },
];

export type SkillGroup = {
  title: string;
  blurb: string;
  color: string;
  icon: "shield" | "cloud" | "db" | "code" | "tool";
  items: string[];
};

export const skills: SkillGroup[] = [
  { title: "Cybersecurity", blurb: "Keeping systems and user data safe.", color: "#ffb400", icon: "shield",
    items: ["Cybersecurity fundamentals", "Access management (RBAC)", "Input sanitization", "XSS prevention"] },
  { title: "Cloud & Networking", blurb: "Reliable infrastructure that stays connected.", color: "#3d7bff", icon: "cloud",
    items: ["Cloud computing fundamentals", "Networking fundamentals", "Network troubleshooting"] },
  { title: "Database Management", blurb: "Designing and querying relational data.", color: "#00c46e", icon: "db",
    items: ["SQL", "MySQL", "Relational schema design", "Query optimization", "Pagination"] },
  { title: "Frameworks & Web", blurb: "Building full-stack web applications.", color: "#ff4d45", icon: "code",
    items: ["Next.js (React)", "Tailwind CSS", "Bootstrap 5", "PHP (CRUD, forms, file uploads)", "JavaScript & TypeScript", "HTML5 & CSS3"] },
  { title: "Tools & Testing", blurb: "Shipping work that's versioned and tested.", color: "#a48bff", icon: "tool",
    items: ["Git & GitHub", "Manual testing", "Bug reporting", "Regression testing"] },
];

export type Project = {
  name: string;
  role: string;
  sub: string;
  color: string;
  icon: "book" | "cup" | "shoe" | "web";
  points: string[];
  tech: string[];
  links: { label: string; href: string }[];
  note?: string;
};

export const projects: Project[] = [
  {
    name: "DHLA E-Library Management System", role: "Thesis project", sub: "Dee Hwa Liong Academy", color: "#0a5cff", icon: "book",
    points: [
      "Built a full-stack, web-based book catalog and circulation tracking system now serving a public catalog (OPAC) of 7,500+ titles and 11,500+ books.",
      "Add/edit book workflows, real-time barcode auto-syncing, multi-field search (Accession No., Title, Author, DDC, Barcode) and paginated catalog views.",
      "Input escaping, XSS output sanitization and book availability tracking for data integrity and reliability.",
    ],
    tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    links: [{ label: "Visit live catalog", href: "https://dhla-elibrary.com/public-opac.php" }],
  },
  {
    name: "After Hours — Coffee Management System", role: "Solo project", sub: "Coffee shop POS & inventory", color: "#00a05a", icon: "cup",
    points: [
      "Full-stack coffee shop point-of-sale and inventory management web application.",
      "Role-based authentication and access control (RBAC) with separate workflows for Managers, Cashiers, Inventory staff and Customers.",
      "Order tracking, POS checkout, supplier and delivery management, reports, and real-time stock monitoring.",
    ],
    tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS", "RBAC"],
    links: [{ label: "View on GitHub", href: "https://github.com/jorelel/Coffee-sales-and-inventory" }],
  },
  {
    name: "KickCraze — Footwear E-Commerce", role: "Solo project", sub: "Online footwear store", color: "#e6261f", icon: "shoe",
    points: [
      "Full-stack footwear e-commerce site with product catalogs, shopping cart and order checkout.",
      "User registration and secure login to manage customer accounts and purchase history.",
      "Responsive landing and product browsing pages for smooth navigation on any device.",
    ],
    tech: ["PHP", "MySQL", "JavaScript", "HTML", "CSS"],
    links: [],
    note: "Demo available on request",
  },
  {
    name: "Portfolio Website", role: "Personal project", sub: "This site", color: "#1b2030", icon: "web",
    points: [
      "My portfolio, built with Next.js (App Router), React, TypeScript and Tailwind CSS, with all content kept in one typed data file.",
      "Statically exported for fast loading and free hosting on Vercel or GitHub Pages; earlier version (Homepage V2) still online.",
    ],
    tech: ["Next.js", "React", "TypeScript", "Tailwind CSS"],
    links: [
      { label: "My GitHub", href: "https://github.com/jorelel" },
      { label: "Homepage V2", href: "https://jorelel.github.io/HomePageV2/index.html" },
    ],
  },
];

export type Cert = { title: string; issuer: string; date: string; code?: string; img: string; color: string };

export const certs: Cert[] = [
  { title: "IT Specialist: Cloud Computing", issuer: "Pearson · Certiport", date: "Nov 24, 2026", code: "rXQ6-uS7W", img: "/img/cert-cloud.jpg", color: "#3d7bff" },
  { title: "IT Specialist: Networking", issuer: "Pearson · Certiport", date: "Apr 24, 2026", code: "waz8d-H9Fu", img: "/img/cert-networking.jpg", color: "#00c46e" },
  { title: "IT Specialist: Cybersecurity", issuer: "Pearson · Certiport", date: "Nov 6, 2025", code: "J7Qq-4wvT", img: "/img/cert-cyber.jpg", color: "#ffb400" },
  { title: "Programming Skills Evaluation — Certificate of Recognition", issuer: "UE College of Computer Studies and Systems", date: "Apr 20, 2026", img: "/img/cert-programming.jpg", color: "#ff4d45" },
  { title: "AI for Good Workshop — Certificate of Completion", issuer: "AI Singapore, supported by Meta", date: "Apr 3, 2025", img: "/img/cert-ai.jpg", color: "#a48bff" },
];

export const timeline = [
  { when: "Expected Jul 2027", title: "Bachelor of Science in Information Technology", text: "University of the East – Manila Campus, Manila, Philippines" },
  { when: "Nov 2026", title: "Pearson IT Specialist: Cloud Computing", text: "Certified in cloud computing fundamentals." },
  { when: "Apr 2026", title: "Passed the Programming Skills Evaluation", text: "UE CCSS requirement for the Thesis/Capstone Project; also certified in Networking the same month." },
  { when: "Nov 2025", title: "Pearson IT Specialist: Cybersecurity", text: "First professional IT certification." },
  { when: "Apr 2025", title: "AI for Good Workshop", text: "AI Singapore, supported by Meta." },
];
