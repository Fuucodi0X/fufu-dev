export interface Location {
  city: string;
  type: 'onsite' | 'remote' | 'hybrid';
}

export interface Experience {
  company: string;
  role: string;
  period: string;
  location: Location;
  type: 'full time' | 'part time' | 'freelance' | 'paid intern';
}

export interface Social {
  name: string;
  url: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  email: string;
  location: string;
  about: string;
  skills: string[];
  socials: Social[];
  experience: Experience[];
}

export const portfolioData: PortfolioData = {
  name: "Fuad Akmel Nur",
  role: "Electrical and Computer Engineer / Full Stack Dev",
  email: "akmelf20work@gmail.com",
  location: "Addis Ababa, Ethiopia",
  about: "I build robust backends and dynamic frontends. Experienced in microservices architecture, secure database deployments, and optimizing scalable systems.",
  skills: [
    "Go (Golang)",
    "Spring Boot",
    "Next.js (React)",
    "TypeScript",
    "Tailwind CSS",
    "PostgreSQL",
    "Oracle",
    "Vue.js (Nuxt)"
  ],
  socials: [
    { name: "GitHub", url: "https://github.com/Fuucodi0X" },
    { name: "LinkedIn", url: "https://www.linkedin.com/in/fuad-akmel-2b6a05224" },
    { name: "Telegram", url: "https://t.me/fufu_ak47" }
  ],
  experience: [
    {
      company: "Bank of Abyssinia",
      role: "DevOps - DBA",
      period: "07/2025 - Present",
      location: { city: "Addis Ababa, Ethiopia", type: "onsite" },
      type: "full time"
    },
    {
      company: "Taptosign",
      role: "Full stack",
      period: "10/2024 - 05/2025",
      location: { city: "USA", type: "remote" },
      type: "freelance"
    },
    {
      company: "Defense Construction Materials Enterprise",
      role: "Full Stack Developer",
      period: "01/2025 - 06/2025",
      location: { city: "Addis Ababa, Ethiopia", type: "remote" },
      type: "freelance"
    },
    {
      company: "Minab IT Solutions",
      role: "Backend Dev",
      period: "06/2024 - 09/2024",
      location: { city: "Addis Ababa, Ethiopia", type: "hybrid" },
      type: "paid intern"
    },
    {
      company: "Hahujobs",
      role: "Frontend Dev",
      period: "06/2024 - 10/2024",
      location: { city: "Addis Ababa, Ethiopia", type: "hybrid" },
      type: "paid intern"
    }
  ]
};
