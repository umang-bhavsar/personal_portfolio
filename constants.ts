
import { UserProfile } from './types';

export const PORTFOLIO_DATA: UserProfile = {
  name: "Umang Bhavsar",
  title: "Computer Science Student & Aspiring Software Engineer",
  bio: "Third-year Computer Science student at the University of British Columbia. Passionate about AI integration, mobile app development, and building data-driven web applications.",
  email: "umangbhavsar4@gmail.com",
  github: "github.com/umang-bhavsar",
  linkedin: "linkedin.com/in/umang-bhavsar-07874629b",
  skills: [
    { 
      category: "Programming Languages", 
      items: ["Python", "Java", "TypeScript", "JavaScript", "C", "C++", "C#", "SQL", "HTML/CSS", "R", "Racket", "Assembly"] 
    },
    { 
      category: "Tools & Frameworks", 
      items: ["React", "React Native", "Node.js", "Express", "Flask", "Docker", "Kubernetes", "Git", "GitHub", "Linux", "TensorFlow", "PySpark", "Hugging Face", "n8n", "LangChain"] 
    },
    { 
      category: "Libraries", 
      items: ["NumPy", "Pandas", "XGBoost", "Streamlit", "JUnit"] 
    }
  ],
  experience: [
    {
      id: "exp1",
      company: "Yug3dai Pvt. Ltd., AI Department",
      role: "Mobile App Development Intern",
      period: "Dec 2025 - Present",
      description: [
        "Leading mobile development for a consumer dating/relationship app (React Native), delivering 10+ core screens and a cohesive component library that accelerates new UI builds.",
        "Implementing end-to-end auth and persistence with Node/Express + MySQL, including JWT login and secure password hashing; designed 4 relational tables and 6+ REST endpoints.",
        "Setting up automated testing and QA for 20+ user flows, targeting higher release confidence and faster iteration."
      ],
      skills: ["React Native", "Node.js", "MySQL", "Testing"]
    },
    {
      id: "exp2",
      company: "UBC Access & Diversity",
      role: "Student Note Taker",
      period: "May 2024 - April 2025",
      description: [
        "Provided detailed and comprehensible lecture notes for students in Math and Computer Science courses such as Matrix Algebra, Discrete Mathematics, and Operating Systems."
      ],
      skills: ["Technical Writing", "Organization", "Academic Support"]
    }
  ],
  projects: [
    {
      id: "p1",
      title: "Movie Recommendation Web App",
      description: "Built a content-based recommender using TF-IDF vectorization and cosine similarity on 4,806 movies, with NLP preprocessing and feature aggregation for fast, relevant results.",
      image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?auto=format&fit=crop&q=80&w=1200",
      tags: ["Python", "NLP", "Streamlit", "Scikit-learn"],
      link: "https://github.com/umang-bhavsar"
    },
    {
      id: "p2",
      title: "MentorLite - AI-Powered LeetCode Mentor",
      description: "Full-stack Chrome extension with a React frontend and Node.js backend, including automated problem extraction via DOM parsing and AI-driven guidance.",
      image: "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&q=80&w=1200",
      tags: ["React", "Node.js", "Chrome Extension", "Together.ai"],
      link: "https://github.com/umang-bhavsar"
    },
    {
      id: "p3",
      title: "Fraud Detection System",
      description: "Developed an XGBoost-based fraud classifier with feature engineering and threshold tuning, achieving 85% recall and integrating Gemini AI for clear model explanations.",
      image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=1200",
      tags: ["Python", "XGBoost", "Gemini AI", "Machine Learning"],
      link: "https://github.com/umang-bhavsar"
    }
  ],
  education: [
    {
      id: "e1",
      institution: "University of British Columbia",
      degree: "Bachelor of Science in Computer Science, 3rd year",
      year: "2023 - 2028",
      details: "Related Coursework: OOP, Software Construction, Operating Systems, Data Structures & Algorithms, Linear Algebra."
    }
  ]
};
