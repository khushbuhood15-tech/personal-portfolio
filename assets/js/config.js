/**
 * ============================================================================
 *  PORTFOLIO CONFIGURATION — RITIKA DESHMUKH (Fictional 2nd-Year CSE Profile)
 * ============================================================================
 *  Update personal details, links, resume file path, and project URLs here.
 *
 *  Note: All details below are realistic fictional sample data for Ritika.
 *  Leave liveUrl / githubUrl as "" (empty string) to open the built-in
 *  interactive preview modal instead of linking to a non-existent URL.
 */

window.PORTFOLIO_CONFIG = {
  // Basic Profile
  name: "Ritika",
  fullName: "Ritika Deshmukh",
  role: "2nd-Year Computer Science Engineering Student",
  location: "Pune, Maharashtra, India",
  college: "Meridian Institute of Technology, Pune",
  academicYear: "2nd Year · B.Tech CSE (2025 – 2029)",
  degree: "B.Tech in Computer Science & Engineering",

  // Resume File Path
  resumeUrl: "assets/resume/Ritika-Resume.pdf",
  resumeFileName: "Ritika-Resume.pdf",

  // Fictional Contact & Social Details (sample identifiers, no real accounts)
  email: "ritika.deshmukh@example.com",
  githubUrl: "",
  githubDisplay: "github.com/ritika-deshmukh-dev",
  linkedinUrl: "",
  linkedinDisplay: "linkedin.com/in/ritika-deshmukh-dev",

  // Projects Data & Editable Links
  projects: {
    portfolio: {
      title: "Ritika's Personal Portfolio",
      category: "Web Design",
      image: "assets/images/project-portfolio.jpg",
      summary:
        "A responsive, dark-themed personal portfolio built during my 2nd year to organize my CSE coursework, technical stack, projects, and hackathon milestones inside a clean glassmorphic layout.",
      highlights: [
        "Mobile-first responsive layout designed for phones, tablets, and desktops",
        "Glassmorphism cards, subtle aurora backdrop, and scroll-spy navigation",
        "Working mobile menu drawer, project preview modal, and PDF resume download",
        "Clean HTML5, Tailwind CSS, and Vanilla JavaScript organized with config.js"
      ],
      tech: ["HTML5", "Tailwind CSS", "JavaScript", "Responsive UI"],
      liveUrl: "",
      githubUrl: ""
    },
    ecommerce: {
      title: "Element — Online Shopping Website",
      category: "Web Apps",
      image: "assets/images/project-ecommerce.jpg",
      summary:
        "A minimalist e-commerce storefront mockup featuring studio product cards for audio gear, footwear, and watches, paired with a live shopping cart sidebar and clean checkout layout.",
      highlights: [
        "Responsive product grid with crisp hover transitions and category browsing",
        "Interactive cart panel tracking item quantities and live order subtotal",
        "Accessible button hierarchy and clean dark-mode visual contrast",
        "Built to practice DOM manipulation, state updates, and UI layout systems"
      ],
      tech: ["HTML5", "CSS3", "Tailwind CSS", "JavaScript"],
      liveUrl: "",
      githubUrl: ""
    },
    food: {
      title: "Gastro — Online Food Ordering App",
      category: "Web Apps",
      image: "assets/images/project-food.jpg",
      summary:
        "An interactive food ordering web interface displaying curated meals, dietary filters, dish ratings, and a real-time order summary sidebar tailored for fast mobile browsing.",
      highlights: [
        "Category filter tabs for pizzas, ramen bowls, fresh greens, and desserts",
        "Live order summary calculating subtotal, delivery fee, and final total",
        "Client-side cart persistence using LocalStorage across page refreshes",
        "Streamlined responsive cards optimized for small-screen ordering"
      ],
      tech: ["HTML5", "Tailwind CSS", "JavaScript", "LocalStorage"],
      liveUrl: "",
      githubUrl: ""
    }
  }
};
