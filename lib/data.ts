// lib/data.ts

export const personalInfo = {
  name: "Dhaval Dharaiya",
  role: "Full Stack Developer",
  roles: ["Full Stack Developer", "Mobile App Developer", "SQL Developer"],
  tagline: "Building Digital Experiences for over a year",
  bio: "I'm a passionate developer specializing in both mobile and web development. With hands-on experience in Flutter, Dart, React, Python, Java, and SQL, I build seamless and robust digital solutions from end to end.",
  email: "ddhaval2005@gmail.com",
  phone: "+91 8511339956",
  location: "Rajkot, Gujarat, India",
  github: "https://github.com/ddhaval2005",
  linkedin: "https://www.linkedin.com/in/dhaval-dharaiya-43b844302",
  resume: "/Dhaval_Resume.pdf",
};

export const skills = [
  { name: "Flutter", level: 90, icon: "📱" },
  { name: "Dart", level: 85, icon: "🎯" },
  { name: "React", level: 80, icon: "⚛️" },
  { name: "Python", level: 75, icon: "🐍" },
  { name: "Java", level: 70, icon: "☕" },
  { name: "SQL", level: 85, icon: "🗄️" },
  { name: "Firebase", level: 80, icon: "🔥" },
];

export const projects = [
  {
    id: 1,
    title: "UrbanServe",
    description: "A comprehensive service provider booking application with dynamic home page, provider panels, and premium user experience.",
    image: "/projects/urbanserve2_banner.png",
    imageClassName: "object-[20%_top]", // Shifts the photo a little bit left
    tech: ["Flutter", "Dart", "Firebase"],
    liveUrl: "#",
    githubUrl: "https://github.com/ddhaval2005/UrbanServe2",
    featured: true,
  },
  {
    id: 2,
    title: "CalcMate",
    description: "A versatile calculator application with advanced mathematical functions and a clean user interface.",
    image: "/projects/CalcMate.jpg",
    imageClassName: "object-center",
    tech: ["Java", "Android Studio"],
    liveUrl: "https://play.google.com/store/apps/details?id=com.marwadiuniversity.calcmate_new",
    githubUrl: "https://github.com/ddhaval2005/CalcMate",
    featured: true,
  },
];

export const experience = [
  {
    company: "Freelance",
    role: "Full Stack / Mobile Developer",
    duration: "2023 - Present",
    description: "Built custom websites and mobile applications for various clients. Specialized in Flutter and React development, delivering high-performance cross-platform solutions like UrbanServe and CalcMate.",
    logo: "💻",
  },
  {
    company: "Marwadi University",
    role: "B.Tech in Computer Engineering",
    duration: "2023 - 2027", // Assuming a typical 4 year program based on start date
    description: "Specializing in software engineering, mobile application development, and database management. Consistently applying academic concepts to real-world freelance projects.",
    logo: "🎓",
  }
];

export const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Projects", href: "/projects" },
  { name: "Contact", href: "/contact" },
];
