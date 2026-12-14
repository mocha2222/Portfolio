import { motion } from "framer-motion";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6 },
};

const staggerContainer = {
  animate: {
    transition: {
      staggerChildren: 0.1,
    },
  },
};

const projects = [
  {
    title: "DEBC Event Management System (Internship Project)",
    href: "https://form.debc.gov.kh/login",
    description: "Built an event registration and QR code attendance system that lets organizers create forms, register guests, track attendance, and export data.",
    tags: ["Vue.js", "NestJS", "MySQL"],
    image: "/debc.png",
    preview: "dashboard",
  },
  {
    title: "Stationary Website (Group Project)",
    href: "https://stationery-store-ip.vercel.app",
    image: "/E-commerce.png",
    description: "A responsive website designed to showcase stationary products and provide basic product information.",
    tags: ["Vue JS", "CSS & Bootstrap", "Express"],
  },
  {
    title: "Internship Management System (Group Project)",
    href: "https://github.com/Malikaaaaaaaaaaa/Student-Internship-Management-System.git",
    image: "/Internship.png",
    description: "A website designed to manage internship applications and provide internship opportunity information.",
    tags: ["Thymeleaf", "Spring Boot"],
  },
  {
    title: "Souvenir Shop App (Group Project)",
    href: "https://github.com/mocha2222/Gift-Store.git",
    description: "Developed the entire back-end API with NestJS and built the Artisan mobile app screens with Flutter.",
    tags: ["NestJS", "Flutter"],
    image: "/souvenir.png",
    preview: "mobile",
  },
  {
    title: "Skincare Website (Individual Project)",
    href: "https://github.com/mocha2222/Skincare-Shop.git",
    image: "/SkincareShop.png",
    description: "A responsive website designed to showcase skincare products and provide basic product information.",
    tags: ["HTML", "CSS & Bootstrap", "JavaScript"],
  },
  {
    title: "Automata Project (Group Project)",
    href: "https://github.com/mocha2222/automata-project.git",
    image: "/Automata.png",
    description: "A simple tool for calculating the DFA and NFA, convert NFA to DFA and Minimize DFA.",
    tags: ["Html & Css", "JavaScript"],
  },
  {
    title: "Word Prediction Tool in MATLAB (Group Project)",
    href: "https://github.com/yourusername/word-prediction-tool",
    image: "/WordPrediction.png",
    description: "A simple tool that predicts the next word based on bigram modeling.",
    tags: ["MATLAB"],
  },
  {
    title: "Weather App",
    href: "https://github.com/yourusername/weather-app",
    image: "/WeatherApp.png",
    description: "A simple and user-friendly web application that provides real-time weather updates including temperature, humidity, wind speed, and conditions.",
    tags: ["HTML", "CSS", "JavaScript"],
  },
  {
    title: "Research on the Benefits of Blended Learning (Group Project)",
    href: "/blended-learning.pdf",
    description: "Wrote the literature review and methodology sections for a group study on the benefits of blended learning.",
    tags: ["Research", "View paper (PDF) ↗"],
    image: "/blended-learning.png",
    preview: "document",
  },
  {
    title: "Project Proposal and Implementation (Group Project)",
    href: "/workshop-report.pdf",
    description: "Organized and led a workshop in Takeo Province on the importance of the English language in higher education.",
    tags: ["Workshop", "View report (PDF) ↗"],
    image: "/workshop-report.png",
    preview: "document",
  },
];

export const Projects = () => {
  return (
    <motion.section
      id="projects"
      className="projects"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <motion.h2
        variants={fadeInUp}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        My Projects
      </motion.h2>

      <motion.div
        className="project-grid"
        variants={staggerContainer}
        initial="initial"
        whileInView="animate"
        viewport={{ once: true }}
      >
        {projects.map(({ title, href, description, tags, image, preview }) => (
          <motion.a
            key={href}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="project-card"
            variants={fadeInUp}
            whileHover={{ y: -10 }}
          >
            <div className="project-image" data-preview={preview}>
              <motion.img
                src={image}
                alt=""
                loading="lazy"
                whileHover={{ scale: 1.05 }}
                transition={{ duration: 0.2 }}
              />
            </div>
            <h3>{title}</h3>
            <p>{description}</p>
            <div className="project-tech">
              {tags.map(tag => <span key={tag}>{tag}</span>)}
            </div>
          </motion.a>
        ))}
      </motion.div>
    </motion.section>
  );
};
