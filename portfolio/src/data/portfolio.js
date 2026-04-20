import { Monitor, Server, Wrench, Shield, Zap, BookOpen } from "lucide-react";
import avatarImg from "../assets/images/avatar.png";

export const personalInfo = {
  name: "Pranjal Chhetri",
  role: "IT Support Specialist",
  tagline: "Bridging the gap between technology and efficiency.",
  bio: "Motivated and detail-oriented IT graduate seeking an entry-level IT Support Specialist position to apply technical knowledge in computer networks, hardware, and software systems while contributing to efficient IT operations.",
  email: "pranjalchhetri69@gmail.com",
  phone: "9826645505",
  location: "Amarsingh, 33700 Pokhara, Nepal",
  cvUrl: "#", // Add the link to actual CV if available
  avatar: avatarImg,
};

export const socialLinks = [
  { label: "LinkedIn", href: "#", icon: "linkedin" },
  { label: "GitHub", href: "#", icon: "github" },
  { label: "Twitter", href: "#", icon: "twitter" }
];

export const skills = [
  {
    category: "Networking & Security",
    icon: Shield,
    items: [
      { name: "Computer Networks Concepts", level: 90 },
      { name: "Troubleshooting & Diagnostics", level: 85 },
    ]
  },
  {
    category: "Systems & Hardware",
    icon: Monitor,
    items: [
      { name: "Windows/Linux Administration", level: 85 },
      { name: "Hardware Installation & Repair", level: 90 },
      { name: "Software Config & Maintenance", level: 85 },
    ]
  },
  {
    category: "Development",
    icon: Server,
    items: [
      { name: "Java", level: 75 },
      { name: "Python", level: 70 },
    ]
  },
  {
    category: "Soft Skills",
    icon: Zap,
    items: [
      { name: "Problem-Solving", level: 95 },
      { name: "Communication", level: 90 },
      { name: "Analytical Thinking", level: 90 },
    ]
  }
];

export const education = [
  {
    degree: "Bachelor's Degree in Information Technology",
    school: "Nepal",
    period: "Present"
  }
];

export const projects = [
  {
    id: 1,
    title: "Campus Network Infrastructure Setup",
    description: "Designed and simulated a comprehensive network topology for an academic building using Cisco Packet Tracer, ensuring optimal routing and security.",
    image: "https://images.unsplash.com/photo-1544197150-b99a580bb7a8?q=80&w=800&auto=format&fit=crop",
    techStack: ["Cisco Packet Tracer", "Networking", "Subnetting"],
    category: "Networking",
    githubUrl: "#",
    liveUrl: "#",
    featured: true
  },
  {
    id: 2,
    title: "Automated Backup & Recovery System",
    description: "Developed a Python script to automate daily backups of critical local servers to remote storage, including error logging and notification features.",
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
    techStack: ["Python", "Linux Shell", "Cron"],
    category: "Automation",
    githubUrl: "#",
    liveUrl: "#",
    featured: true
  },
  {
    id: 3,
    title: "Hardware Diagnostic Toolkit",
    description: "Created a comprehensive suite of tools configured on a bootable USB to quickly diagnose and repair common hardware faults in workstation machines.",
    image: "https://images.unsplash.com/photo-1597872200969-2b65d56bd16b?q=80&w=800&auto=format&fit=crop",
    techStack: ["Windows PE", "Diagnostic Tools", "Hardware"],
    category: "Hardware",
    githubUrl: "#",
    liveUrl: "#",
    featured: false
  }
];

export const experience = [
  {
    company: "Academic Project Work",
    role: "IT Support",
    period: "Present",
    location: "Nepal",
    bullets: [
      "Installed and configured computer systems and applications.",
      "Monitored and maintained system performance.",
      "Diagnosed and resolved hardware and software issues.",
      "Provided technical support during academic tasks and group projects."
    ]
  }
];

export const navLinks = [
  { label: "Home", target: "hero" },
  { label: "About", target: "about" },
  { label: "Skills", target: "skills" },
  { label: "Projects", target: "projects" },
  { label: "Experience", target: "experience" },
  { label: "Contact", target: "contact" }
];
