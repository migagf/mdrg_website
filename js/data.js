// ============================================================
// data.js — Edit this file to update lab content
// ============================================================

const LAB = {
  name: "SDM Lab",
  fullName: "Structural Dynamics & Monitoring Laboratory",
  university: "University of California, Berkeley",
  department: "Department of Civil & Environmental Engineering",
  location: "Davis Hall, UC Berkeley, Berkeley, CA 94720",
  email: "lab@berkeley.edu",
  stats: {
    publications: 42,
    projects: 8,
    members: 14
  },
  tagline: "Engineering <em>resilience</em><br>through structural intelligence",
  description: "We develop sensing, monitoring, and computational frameworks to understand, predict, and extend the life of complex engineering structures."
};

// ---- RESEARCH PROJECTS ----------------------------------------
// Fields: tag, name, description
const PROJECTS = [
  {
    tag: "Sensing & Structural Health Monitoring",
    name: "Wireless sensor networks for bridge health monitoring",
    description: "Low-power IoT sensor arrays for real-time structural health monitoring of long-span bridges under environmental and traffic loads."
  },
  {
    tag: "Dynamics",
    name: "Nonlinear vibration of offshore wind turbine foundations",
    description: "Numerical and experimental investigation of soil-structure interaction and fatigue accumulation in monopile foundations."
  },
  {
    tag: "Machine Learning",
    name: "Data-driven damage detection using modal analysis",
    description: "Physics-informed neural networks combined with operational modal analysis for automated anomaly detection."
  },
  {
    tag: "Materials",
    name: "Fatigue life estimation of welded steel joints",
    description: "Probabilistic fracture mechanics approaches to fatigue crack propagation under multiaxial stress states."
  },
  {
    tag: "Seismic Risk",
    name: "Fragility analysis of reinforced concrete frames",
    description: "Multi-fidelity surrogate modeling for regional seismic risk assessment of urban building portfolios."
  },
  {
    tag: "Computation",
    name: "GPU-accelerated nonlinear dynamic analysis",
    description: "High-performance computing frameworks for time-history analysis of large-scale structural models."
  }
];

// ---- PUBLICATIONS ---------------------------------------------
// type: "journal" | "conference"
// Fields: year, title, authors, venue, doi (optional), type
const PUBLICATIONS = [
  {
    year: 2025,
    title: "Physics-informed neural networks for output-only system identification under non-stationary excitation",
    authors: "A. Chen, M. Torres, R. Patel, J. Smith",
    venue: "Mechanical Systems and Signal Processing",
    doi: "https://doi.org/10.1016/example",
    type: "journal"
  },
  {
    year: 2024,
    title: "Fatigue damage index estimation for steel railway bridges using long-term monitoring data",
    authors: "J. Smith, L. Wang, A. Chen",
    venue: "Engineering Structures",
    doi: "",
    type: "journal"
  },
  {
    year: 2024,
    title: "Compressed sensing for sparse structural response reconstruction in large-scale monitoring",
    authors: "R. Patel, M. Torres",
    venue: "IMAC-XLII Conference Proceedings",
    doi: "",
    type: "conference"
  },
  {
    year: 2024,
    title: "Bayesian model updating for finite element models of wind turbine towers",
    authors: "L. Wang, J. Smith, K. Novak",
    venue: "Journal of Sound and Vibration",
    doi: "",
    type: "journal"
  },
  {
    year: 2023,
    title: "Operational modal analysis of a cable-stayed bridge under ambient excitation: a comparative study",
    authors: "A. Chen, K. Novak, J. Smith",
    venue: "Earthquake Engineering & Structural Dynamics",
    doi: "",
    type: "journal"
  },
  {
    year: 2023,
    title: "Multi-fidelity surrogate modeling for seismic fragility assessment",
    authors: "M. Torres, J. Smith",
    venue: "ASCE Structures Congress 2023",
    doi: "",
    type: "conference"
  }
];

// ---- NEWS -----------------------------------------------------
// Fields: date, headline, body
const NEWS = [
  {
    date: "March 2025",
    headline: "New NSF grant awarded for infrastructure resilience research",
    body: "The lab received a 3-year NSF grant to develop real-time monitoring frameworks for aging bridge infrastructure nationwide."
  },
  {
    date: "January 2025",
    headline: "Best paper award at IMAC 2025",
    body: "R. Patel and M. Torres won the best student paper award for their work on compressed sensing in structural monitoring."
  },
  {
    date: "October 2024",
    headline: "Lab welcomes two new PhD students",
    body: "We are excited to welcome Yuki Tanaka and Carlos Mendes to the team for the 2024–25 academic year."
  },
  {
    date: "August 2024",
    headline: "Paper accepted in Mechanical Systems and Signal Processing",
    body: "Congratulations to A. Chen et al. on the acceptance of their paper on physics-informed neural networks for system identification."
  },
  {
    date: "June 2024",
    headline: "Lab presents at WCEE 2024 in Sendai, Japan",
    body: "Three lab members presented research at the 18th World Conference on Earthquake Engineering."
  },
  {
    date: "April 2024",
    headline: "Open PhD position — seismic monitoring",
    body: "We are seeking a motivated PhD student to work on sensor fusion and machine learning for seismic structural monitoring. See the Contact section."
  }
];

// ---- TEAM -----------------------------------------------------
// role: "pi" | "postdoc" | "phd" | "master" | "undergrad" | "staff"
// initials: 2 letters shown in avatar (auto-generated if omitted)
// Fields: name, role, title, email (optional), website (optional)
const TEAM = [
  {
    name: "Prof. Jane Smith",
    initials: "JS",
    role: "pi",
    title: "Principal Investigator"
  },
  {
    name: "Dr. Anna Chen",
    initials: "AC",
    role: "postdoc",
    title: "Postdoctoral Researcher"
  },
  {
    name: "Ravi Patel",
    initials: "RP",
    role: "phd",
    title: "PhD Candidate"
  },
  {
    name: "Maria Torres",
    initials: "MT",
    role: "phd",
    title: "PhD Candidate"
  },
  {
    name: "Liang Wang",
    initials: "LW",
    role: "phd",
    title: "PhD Student"
  },
  {
    name: "Karel Novak",
    initials: "KN",
    role: "phd",
    title: "PhD Student"
  },
  {
    name: "Yuki Tanaka",
    initials: "YT",
    role: "phd",
    title: "PhD Student"
  },
  {
    name: "Carlos Mendes",
    initials: "CM",
    role: "phd",
    title: "PhD Student"
  }
];
