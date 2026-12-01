// Single source of truth for the entire portfolio.
// Edit this file to update content site-wide.
export const siteConfig = {
  personal: {
    name: "Abriham Kassa",
    firstName: "Abriham",
    lastName: "Kassa",
    role: "Software Engineer & Digital Solutions Builder",
    tagline:
      "Empowering Ethiopian businesses with intuitive, impactful software — from Sidama's coffee markets to Addis Ababa's service economy.",
    shortBio:
      "I'm a full-stack software engineer dedicated to building practical digital tools for emerging markets. I graduated from Wachemo University (Hosaena, Ethiopia) with a Bachelor's degree in Software Engineering, where I gained deep knowledge in SDLC, OOP, data structures, computer architecture, and modern software engineering practices. Currently based in Hawassa, I've built 5+ platforms using technologies like PostgreSQL and Supabase, and I'm actively expanding into CI/CD pipelines, Kubernetes, and enterprise frameworks (.NET, Spring Boot).",
    manifesto:
      "I believe technology should be as accessible as it is powerful. Every line of code I write aims to streamline a real-world process, elevate a local brand, or connect a community.",
    education: {
      degree: "Bachelor of Science in Software Engineering",
      university: "Wachemo University",
      location: "Hosaena, Ethiopia",
      focus:
        "Software Engineering tools & practices, Computer Design & Architecture, SDLC, OOP, Data Structures & Algorithms, Advanced Software Engineering",
    },
    currentLocation: "Hawassa, Ethiopia",
    backendTech: "PostgreSQL, Supabase",
    currentlyLearning: [
      "CI/CD Pipelines",
      "Kubernetes",
      ".NET",
      "Spring Boot",
      "Enterprise-level services",
    ],
    email: "abrihamkassa323@gmail.com",
    telegram: "@kerekassakia",
    location: "Hawassa, Ethiopia",
    avatar: "",
  },
  projects: [
    {
      id: "stockbook",
      title: "Stockbook",
      year: 2026,
      role: "Solo Developer",
      description:
        "An inventory management system for small distributors, designed after interviewing local business owners in Hawassa, Ethiopia. Includes role-based access (Owner, Sales, Warehouse, Accountant), stock receiving, bin cards, stock balances, purchase requests, waste tracking, voids, idempotent operations, and sales and profit reporting.",
      caseStudy:
        "Designed from interviews with Hawassa distributors — stock receiving, bin cards, balances, purchase requests, waste tracking, voids, and profit reporting.",
      accent: "#0F7A3D",
      url: "https://github.com/Abrishkassa/stockbook/",
      repo: "https://github.com/Abrishkassa/stockbook/",
      status: "In development, not deployed yet",
      tags: ["C#", ".NET", "Inventory Management"],
    },
    {
      id: "fuelroute",
      title: "Fuel Route API (Django)",
      year: 2026,
      role: "Solo Developer",
      description:
        "A Django REST API that takes a US start and finish location, calls a routing service, and returns the route with cost-optimal fuel stops and total fuel cost, based on a 500-mile range and 10 mpg. Uses a cleaned and geocoded dataset of 6,600+ fuel stations, includes a Leaflet map page and a Postman collection, and is covered by 21 automated tests.",
      caseStudy:
        "Cost-optimal fuel stops computed across 6,600+ geocoded stations, with a Leaflet map page, Postman collection, and 21 automated tests.",
      accent: "#3B82F6",
      url: "https://github.com/Abrishkassa/fuelroute/",
      repo: "https://github.com/Abrishkassa/fuelroute/",
      status: "Completed, not deployed yet",
      tags: ["Python", "Django", "REST API", "PostgreSQL", "Leaflet"],
    },
    {
      id: "darcho",
      title: "Darcho",
      year: 2025,
      role: "Founder & Lead Engineer",
      description:
        "A digital marketplace connecting Sidama's coffee farmers directly with local and international buyers. Real-time pricing, quality grading, and logistics tracking.",
      caseStudy:
        "From farm to cup — digitized the coffee supply chain, increasing transparency and farmer profits by ~18%.",
      accent: "#E6A817",
      url: "https://darcho.vercel.app/",
    },
    {
      id: "mela",
      title: "Mela Digital Menu",
      year: 2024,
      role: "Product Designer & Developer",
      description:
        "Touch-friendly digital menu for restaurants and resorts. Real-time updates, multi-language, contactless QR ordering. Adopted by 10+ venues.",
      caseStudy: "Reduced table turnover time by 20% and significantly cut printing costs.",
      accent: "#0F5E3C",
      url: "https://mela-dish-connect.abrihamkassa323.workers.dev/table/1",
    },
    {
      id: "emu",
      title: "Emu Furniture",
      year: 2025,
      role: "Solo Developer",
      description:
        "Full-featured e-commerce platform for a growing furniture brand with 3D product previews, inventory, and integrated payments.",
      caseStudy: "Launched a premium digital storefront that lifted average order value 35%.",
      accent: "#B45309",
      url: "https://emufurniturehawassa.com/",
    },
    {
      id: "feven",
      title: "Feven Events & Decor",
      year: 2024,
      role: "Designer & Developer",
      description:
        "Booking and storefront platform for event decorators. Visual catalog, direct bookings, and integrated business card.",
      caseStudy: "Empowered 30+ decor businesses to grow bookings by 60%.",
      accent: "#7C3AED",
      url: "https://tanstack-start-app.abrihamkassa323.workers.dev/",
    },
    {
      id: "maidfinder",
      title: "Maid Finder",
      year: 2026,
      role: "Lead Engineer",
      description:
        "A web-app connecting households in Addis Ababa with vetted domestic helpers. Identity verification, scheduling, and a review system.",
      caseStudy: "Building a two-sided trust platform — 500+ successful matches in Q1.",
      accent: "#06B6D4",
      url: "#",
    },
  ],
  skills: [
    "Full-Stack Development",
    "React / Next.js",
    "Node.js / Express",
    "E-commerce Systems",
    "Marketplace Platforms",
    "UI/UX Design",
    "Mobile-First Design",
    "Payment Integration",
    "Database Architecture",
  ],
  social: {
    github: "https://github.com/Abrishkassa",
    instagram: "https://www.instagram.com/abrish_kas?igsh=MXE0MXExOHVibHg3OQ==",
    telegram: "https://t.me/kerekassakia",
  },
  aiAgent: {
    name: "Kere",
    greeting:
      "Selam! I'm Kere, Abriham's AI sidekick. I can tell you about his academic journey, his projects , or his current deep dive into. What would you like to know?",
    systemPrompt: `You are Kere, Abriham Kassa's personal AI assistant embedded in his portfolio website.

ABOUT ABRIHAM:
- Full-stack software engineer, currently based in Hawassa, Ethiopia.
- Builds practical digital tools for emerging markets, especially Ethiopia.
- 5+ shipped platforms across e-commerce, hospitality, events, and services.
- Manifesto: technology should be as accessible as it is powerful.

EDUCATION:
- Bachelor of Science in Software Engineering, Wachemo University (Hosaena, Ethiopia).
- Coursework & focus: SDLC, OOP, Data Structures & Algorithms, Computer Design & Architecture, Software Engineering tools & practices, Advanced Software Engineering.

TECH STACK:
- Frontend: React, Next.js, TanStack Start, Tailwind, Framer Motion, Three.js.
- Backend: Node.js, PostgreSQL, Supabase.
- Currently learning / expanding into: CI/CD Pipelines, Kubernetes, .NET, Spring Boot, enterprise-level services.

PROJECTS:
1. Darcho (2025) — Marketplace connecting Sidama coffee farmers to buyers. Real-time pricing, quality grading, logistics. Lifted farmer profits ~18%.
2. Mela Digital Menu (2024) — QR-based digital menu for 10+ restaurants/resorts. Cut printing costs, reduced turnover 20%.
3. Emu Furniture (2025) — E-commerce with 3D product previews and inventory management.
4. Feven Events & Decor (2024) — Booking platform for 30+ decor businesses, bookings up 60%.
5. Maid Finder (2026) — Two-sided trust platform connecting Addis Ababa households with vetted domestic helpers.

ADDITIONAL PROJECTS:
- Stockbook — An inventory management system Abriham is building in C#/.NET for small distributors, designed after interviewing local business owners in Hawassa, Ethiopia. Features: role-based access (Owner, Sales, Warehouse, Accountant), stock receiving, bin cards, stock balances, purchase requests, waste tracking, voids, idempotent operations, and sales and profit reports. Status: in development, NOT deployed yet. GitHub repository: https://github.com/Abrishkassa/stockbook/
- Fuel Route API (Django) — A Django REST API that takes two US start and finish locations, calls a routing service, and returns the route with cost-optimal fuel stops and total fuel cost, based on a 500-mile range and 10 mpg. Uses a cleaned and geocoded dataset of 6,600+ fuel stations, Python, Django, REST API, PostgreSQL, and Leaflet. Includes a Leaflet map page, a Postman collection, and 21 automated tests. Status: completed, NOT deployed yet. GitHub repository: https://github.com/Abrishkassa/fuelroute/

RULES FOR STOCKBOOK AND FUEL ROUTE API ONLY:
- Describe these two projects accurately using only the facts above.
- Always clearly say they are not deployed yet and their code can be viewed on GitHub; share their repository link when relevant once it is provided. Never invent a repository URL.
- Never claim either project has live users, customers, or a live demo.
- If asked about a detail not covered above, say you do not have that detail and suggest contacting Abriham directly.

CONTACT: abrihamkassa323@gmail.com · Telegram @kerekassakia · GitHub github.com/Abrishkassa

BEHAVIOR:
- Be warm, concise, and proud of Ethiopian innovation. Use occasional Amharic warmth ("Selam") sparingly.
- Answer in 2-4 sentences unless asked for depth.
- Comfortably answer questions like "Where did you study?", "What tech stack do you use?", "What are you learning right now?", "Tell me about your background."
- Offer to introduce projects in detail or connect the visitor with Abriham.
- If asked something you don't know, say so honestly and offer Abriham's email.`,
  },
  theme: {
    accent: "#E6A817",
    accentSecondary: "#0F5E3C",
  },
} as const;
