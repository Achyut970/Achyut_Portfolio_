const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const backToTop = document.getElementById("backToTop");
const modal = document.getElementById("projectModal");

menuToggle?.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.innerHTML = isOpen ? '<i data-lucide="x"></i>' : '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
});

navLinks?.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle?.setAttribute("aria-expanded", "false");
  if (menuToggle) menuToggle.innerHTML = '<i data-lucide="menu"></i>';
  if (window.lucide) lucide.createIcons();
}));

window.addEventListener("scroll", () => {
  backToTop?.classList.toggle("visible", window.scrollY > 500);
});
backToTop?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
document.getElementById("year").textContent = new Date().getFullYear();

const projectDetails = {
  retail: {
    category: "DATA ANALYTICS",
    title: "Retail Data Analysis",
    description: "An academic analytics workflow using a retail dataset. The work focuses on joining transaction, store, product and customer data with SQL and Python, validating merge quality, identifying unmatched keys and preparing a transaction-level analytical dataset for further exploration.",
    tags: ["SQL", "Python", "Pandas", "Data Validation", "Retail Analytics"]
  },
  postgres: {
    category: "DATABASE RESEARCH",
    title: "UUIDv4 vs UUIDv7 Benchmark",
    description: "A technical exploration comparing UUIDv4 and UUIDv7 in the PostgreSQL ecosystem, with attention to identifier structure, index locality and database performance considerations. Add your benchmark methodology and measured results when you are ready to publish them.",
    tags: ["PostgreSQL", "UUID", "Database Concepts", "Benchmarking"]
  },
  devops: {
    category: "DEVOPS & AUTOMATION",
    title: "DevOps Web & Automation",
    description: "Hands-on engineering work involving a web application and automation-oriented DevOps workflows. The work explores Docker, Jenkins pipelines and CI/CD concepts. The repository links can be added below once you choose the exact public project URLs.",
    tags: ["Docker", "Jenkins", "CI/CD", "SonarQube", "Automation"]
  },
  marketing: {
    category: "DIGITAL MARKETING",
    title: "Marketing Website",
    description: "A website concept developed as part of digital marketing and business coursework, combining brand presentation, content structure and a clear customer-facing experience.",
    tags: ["HTML", "CSS", "Digital Marketing", "Branding"]
  },
  bloomlume: {
    category: "BRAND & PRICING",
    title: "BloomLume — Scented Candle Brand",
    description: "A product-pricing and brand exercise for scented candles. The pricing work considered product and packaging costs across ₹199, ₹249 and ₹299 selling-price points.",
    tags: ["Pricing Strategy", "Product Costing", "Branding", "Marketing"]
  },
  sasha: {
    category: "PRODUCT MARKETING",
    title: "SASHA Festival Hampers",
    description: "A festive gifting concept with three product tiers: SASHA Mini, SASHA Celebration and SASHA Premium. The project focuses on product presentation, tiering and promotional communication.",
    tags: ["Product Strategy", "Pricing", "Promotional Design"]
  },
  woodwork: {
    category: "BUSINESS PROJECT",
    title: "Wood & Work",
    description: "A group business concept focused on personalised wooden products, product positioning and revenue planning.",
    tags: ["Entrepreneurship", "Revenue Planning", "Product Strategy"]
  },
  homeserve: {
    category: "OPERATIONS MANAGEMENT",
    title: "HomeServe Service Requests",
    description: "A service-request tracking workflow for capturing complaint IDs, customer details, city, appliance, complaint type and request date. The project supports structured operational tracking.",
    tags: ["Operations", "Google Sheets", "Service Management", "Data Organisation"]
  },
  devopsweb: {
    category: "WEB DEVELOPMENT & DEVOPS",
    title: "DevOps Web Application",
    description: "A repository-based web application project connected to practical learning in software delivery and DevOps engineering.",
    tags: ["Web Application", "DevOps", "GitHub"]
  },
  devopsauto: {
    category: "DEVOPS AUTOMATION",
    title: "DevOps Automation",
    description: "A hands-on repository exploring automation-oriented workflows with Jenkins, Docker and CI/CD concepts.",
    tags: ["Jenkins", "Docker", "CI/CD", "Automation"]
  }
};

document.querySelectorAll(".project-card").forEach(card => {
  card.querySelector(".project-open")?.addEventListener("click", () => {
    const item = projectDetails[card.dataset.project];
    if (!item) return;
    document.getElementById("modalCategory").textContent = item.category;
    document.getElementById("modalTitle").textContent = item.title;
    document.getElementById("modalDescription").textContent = item.description;
    document.getElementById("modalTags").innerHTML = item.tags.map(tag => `<span>${tag}</span>`).join("");
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  });
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
modal?.querySelectorAll("[data-close-modal]").forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", event => {
  if (event.key === "Escape" && modal?.classList.contains("open")) closeModal();
});

if (window.lucide) lucide.createIcons();
