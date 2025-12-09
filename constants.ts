import { Github, Linkedin, Mail, MapPin, Phone } from 'lucide-react';
import { Project, Experience, SocialLink, Education, Certification, SkillCategory } from './types';

export const SKILLS: SkillCategory[] = [
  {
    category: "Languages",
    items: ["JavaScript (ES6+)", "Python", "Java", "C#", "C++", "PHP"]
  },
  {
    category: "Frontend",
    items: ["React.js", "HTML5", "CSS3", "Tailwind CSS", "jQuery", "Framer Motion"]
  },
  {
    category: "Backend & Database",
    items: ["Node.js", "Express.js", "MongoDB", "MySQL"]
  },
  {
    category: "Tools & Platforms",
    items: ["Git & GitHub", "Unity 3D", "Mendix", "Postman", "VS Code"]
  }
];

export const PROJECTS: Project[] = [
  {
    id: 1,
    title: "PeopleSync (HRMS)",
    tag: "FYP / Growth Guild",
    description: "Role-based employee management system allowing work hour tracking, daily reports, and leave management. Features real-time dashboards and secure login.",
    tech: ["Web App", "Database", "Secure Auth"],
    featured: true
  },
  {
    id: 2,
    title: "Kahuta Traffic Racer",
    tag: "Unity / Android",
    description: "A 2D traffic racer game inspired by the iconic Kahuta Road. Experience the rush of dodging traffic in this mobile game.",
    tech: ["Unity", "C#", "Android"],
    featured: true
  },
  {
    id: 3,
    title: "Vehicle Counting App",
    tag: "Civil Engineering Tech",
    description: "Streamlined traffic data collection tool for civil engineers, providing valuable insights for informed decision-making and infrastructure planning.",
    tech: ["Python", "Automation", "Data Analysis"],
    featured: false
  },
  {
    id: 4,
    title: "Turf Time",
    tag: "Mendix Native App",
    description: "Mobile application streamlining football ground bookings and team coordination for users in Rawalpindi/Islamabad.",
    tech: ["Mendix", "Native Mobile", "Booking System"],
    featured: false
  },
  {
    id: 5,
    title: "Train Reservation System",
    tag: "Web App",
    description: "User-friendly system built with PHP/HTML/CSS to search, book, and manage train journeys online.",
    tech: ["PHP", "HTML/CSS", "MySQL"],
    featured: false
  },
  {
    id: 6,
    title: "Summer Hill Hospital",
    tag: "Mendix Web App",
    description: "Hospital planning system designed to manage patient records and administrative tasks efficiently.",
    tech: ["Mendix", "Web App", "Management"],
    featured: false
  }
];

export const EXPERIENCE: Experience[] = [
  {
    id: 0,
    role: "MERN Stack Developer Intern",
    company: "DevGate",
    year: "Present",
    description: "Developing scalable full-stack web applications using MongoDB, Express.js, React, and Node.js. Building responsive front-end interfaces and robust backend APIs."
  },
  {
    id: 1,
    role: "Intern - Mendix Developer",
    company: "Inov8",
    year: "July 2024 - Aug 2024",
    description: "Contributed to building scalable, user-focused applications using Mendix. Collaborated with cross-functional teams to design and deploy solutions aligned with business needs."
  },
  {
    id: 2,
    role: "Hackathon - 3rd Position",
    company: "Huawei",
    year: "June 2024",
    description: "Solved the 'Natural Language requirement to analyze and design models' problem using NLP techniques at a national level hackathon."
  },
  {
    id: 3,
    role: "Hackathon Participant",
    company: "Huawei - Empowerment through learning",
    year: "May 2024",
    description: "Participated in an intense 30-hour innovation marathon, addressing real-world sustainability challenges through the power of Artificial Intelligence."
  },
  {
    id: 4,
    role: "Volunteer",
    company: "Khubaib Foundation Pakistan",
    year: "Feb 2024",
    description: "Assisted with data entry tasks, ensuring accurate and organized information management for the foundation."
  },
  {
    id: 5,
    role: "Team Lead",
    company: "CAUSE Society – CUST",
    year: "May 2023",
    description: "Organized FIFA and Tekken gaming events, managing logistics and team coordination."
  }
];

export const EDUCATION: Education[] = [
  {
    id: 1,
    degree: "Bachelors in Software Engineering",
    institution: "Capital University of Science and Technology",
    year: "Oct 2021 - July 2025",
    details: ""
  },
  {
    id: 2,
    degree: "Intermediate (Computer Science)",
    institution: "College",
    year: "Completed",
    details: ""
  },
  {
    id: 3,
    degree: "O Levels (Biology)",
    institution: "The City School, Capital Campus Islamabad",
    year: "Completed",
    details: ""
  }
];

export const CERTIFICATIONS: Certification[] = [
  {
    id: 1,
    name: "Mendix Rapid Developer",
    issuer: "Mendix",
    year: "2024"
  },
  {
    id: 2,
    name: "Introduction to Git and GitHub",
    issuer: "Google, Coursera",
    year: "2023"
  },
  {
    id: 3,
    name: "Crash Course on Python",
    issuer: "Google, Coursera",
    year: "2023"
  },
  {
    id: 4,
    name: "Cybersecurity",
    issuer: "University of Maryland, Coursera",
    year: "2022"
  }
];

export const CONTACT_INFO = {
  email: "arhamtawan@gmail.com",
  phone: "+92 347 3179123",
  linkedin: "https://linkedin.com/in/arham-awan/",
  location: "Islamabad, Pakistan"
};

export const SOCIALS: SocialLink[] = [
  { name: "Email", url: `mailto:${CONTACT_INFO.email}`, icon: Mail },
  { name: "LinkedIn", url: CONTACT_INFO.linkedin, icon: Linkedin },
  { name: "Phone", url: `tel:${CONTACT_INFO.phone.replace(/\s/g, '')}`, icon: Phone },
];