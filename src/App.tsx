
import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowUpRight,
  Mail,
  Menu,
  Moon,
  Sun,
  ExternalLink,
  Code2,
  BriefcaseBusiness,
  GraduationCap,
  Award,
  FileText,
  X
} from 'lucide-react';

const GITHUB = 'https://github.com/PoornaKG';
const LINKEDIN = 'https://www.linkedin.com/in/poorna-devi-k-g/';
const EMAIL = 'poornadevikg@gmail.com';

const featured = [
  {
    name: 'Farm Saviour',
    tag: 'AI / MACHINE LEARNING',
    desc: 'An AI-powered agricultural support platform combining plant disease detection, crop recommendation and yield prediction.',
    stack: ['Python', 'TensorFlow', 'OpenCV', 'Scikit-learn', 'Flask'],
    url: `${GITHUB}/FarmSavior`
  },
  {
    name: 'TaskFlow',
    tag: 'FULL STACK',
    desc: 'A MERN task management application with REST APIs, CRUD workflows, filtering and task status tracking.',
    stack: ['MongoDB', 'Express', 'React', 'Node.js', 'Tailwind CSS'],
    url: `${GITHUB}/taskflow`
  },
  {
    name: 'Phishing Website Detector',
    tag: 'MACHINE LEARNING',
    desc: 'A Python and Streamlit application that classifies URLs as phishing or legitimate using a trained machine learning model.',
    stack: ['Python', 'Scikit-learn', 'Pandas', 'Streamlit'],
    url: `${GITHUB}/Phishing-Website-Detector`
  },
  {
    name: 'Actionable / Non-Actionable Classifier',
    tag: 'DEEP LEARNING · NLP',
    desc: 'Classifies social media posts using an LSTM-based deep learning approach with a Gradio interface.',
    stack: ['Python', 'LSTM', 'NLP', 'Gradio'],
    url: `${GITHUB}/Actionable-Non-Actionable-Classifier`
  },
];

const skills = [
  ['Programming', ['Java', 'Python', 'JavaScript', 'SQL', 'Kotlin']],
  ['Frontend', ['React.js', 'HTML', 'CSS', 'Tailwind CSS']],
  ['Backend', ['Spring Boot', 'Node.js', 'Express.js', 'REST APIs']],
  ['Databases', ['MySQL', 'PostgreSQL', 'MongoDB', 'JDBC', 'Mongoose']],
  ['AI / ML', ['TensorFlow', 'Scikit-learn', 'OpenCV', 'Computer Vision', 'Pandas', 'NumPy', 'EfficientNet-B3', 'Random Forest']],
  ['Tools', ['Git', 'GitHub', 'IntelliJ IDEA', 'VS Code', 'Android Studio', 'Google Colab', 'Figma', 'Excel']],
];

const certifications = [
  ['Object-Oriented Programming in Java', 'IBM · Coursera', 'Jul 2025'],
  ['SQL: A Practical Introduction for Querying Databases', 'IBM · Coursera', 'May 2025'],
  ['Cloud Technical Essentials', 'Amazon Web Services · Coursera', 'Sep 2025'],
  ['Foundations of User Experience (UX) Design', 'Google', 'Jun 2025'],
  ['Technology Job Simulation', 'Deloitte · Forage', 'Jun 2025'],
  ['Introduction to Front-End Development', 'Meta', 'Apr 2025'],
  ['Mobile App UI/UX Design in Figma', 'Udemy', 'Apr 2025'],
  ['Data Science & Analytics', 'HP LIFE', 'Jan 2025'],
  ['Learn HTML and CSS from Beginning to Advanced', 'Udemy', 'Jan 2025'],
  ['Privacy and Security in Online Social Media', 'NPTEL', 'Apr 2024'],
];

const achievements = [
  '1st Prize — Proto-X-Expo Project Presentation Contest (Elecxy2k26 Symposium)',
  'Top 7 out of 39 teams — State-Level Coding Hackathon 2025',
  'Special Appreciation Award — State-Level Coding Hackathon 2025',
  '1st Prize — Figma Fusion UI/UX Design Competition (Cluster’25)',
  'Solved 300+ Data Structures and Algorithms problems on LeetCode',
];

function App() {
  const [dark, setDark] = useState(() => localStorage.getItem('theme') !== 'light');
  const [menu, setMenu] = useState(false);

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    localStorage.setItem('theme', dark ? 'dark' : 'light');
  }, [dark]);

  const nav = [
    'About',
    'Skills',
    'Projects',
    'Experience',
    'Education',
    'Achievements',
    'Research',
    'Certifications',
    'Contact'
  ];

  const closeMenu = () => setMenu(false);

  return (
    <div className="app">
      <header className="topbar">
        <a className="brand" href="#home">
          POORNA<span>.DEVI</span>
        </a>

        <nav className={menu ? 'nav open' : 'nav'}>
          {nav.map(n => (
            <a key={n} href={`#${n.toLowerCase()}`} onClick={closeMenu}>
              {n}
            </a>
          ))}
        </nav>

        <div className="top-actions">
          <button className="icon-btn" aria-label="Toggle theme" onClick={() => setDark(!dark)}>
            {dark ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          <button className="icon-btn mobile-menu" aria-label="Toggle menu" onClick={() => setMenu(!menu)}>
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        <section className="hero section" id="home">
          <div className="hero-copy">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="eyebrow"
            >
              <span className="pulse" />
              AVAILABLE FOR OPPORTUNITIES · CHENNAI, INDIA
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.08, duration: 0.7 }}
            >
              Poorna Devi <span>K G.</span>
            </motion.h1>

            <motion.h2
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
            >
              Software Developer <i>·</i> Problem Solver <i>·</i> Builder
            </motion.h2>

            <p className="hero-description">
              I build scalable and efficient systems, from full-stack applications to AI-powered solutions.
              Passionate about solving real-world problems through thoughtful engineering.
            </p>

            <div className="hero-buttons">
              <a className="btn primary" href="#projects">
                Explore projects <ArrowUpRight size={17} />
              </a>
              <a className="btn secondary" href="/Poorna_Devi_KG_Resume.pdf" download>
                Download resume <FileText size={16} />
              </a>
            </div>

            <div className="socials">
              <a href={GITHUB} target="_blank" rel="noreferrer">
                <Code2 /> GitHub
              </a>
              <a href={LINKEDIN} target="_blank" rel="noreferrer">
                <BriefcaseBusiness /> LinkedIn
              </a>
              <a href={`mailto:${EMAIL}`}>
                <Mail /> Email
              </a>
            </div>
          </div>

          <motion.div
            className="hero-art"
            initial={{ opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2, duration: 0.8 }}
          >
            <div className="orbit orbit-one" />
            <div className="orbit orbit-two" />
            <div className="hero-monogram">P<span>K</span></div>
            <div className="floating-card card-top">
              <Code2 size={16} /> Java · Python · React
            </div>
            <div className="floating-card card-bottom">
              <span className="tiny-dot" /> AI / ML · Backend · DSA
            </div>
            <div className="art-caption">BUILD · LEARN · ITERATE</div>
          </motion.div>

          <a href="#about" className="scroll-hint">
            SCROLL TO EXPLORE <ArrowDown size={14} />
          </a>
        </section>

        <section className="section about-section" id="about">
          <div className="section-heading">
            <span>01 / ABOUT</span>
            <h2>Curious by nature.<br /><em>Engineer by choice.</em></h2>
          </div>

          <div className="about-grid">
            <p className="large-copy">
              I'm a B.Tech Information Technology student at Velammal College of Engineering and Technology,
              focused on building practical software and intelligent applications.
            </p>

            <div className="about-details">
              <p>
                My work spans Java backend development, MERN stack applications, machine learning and computer vision.
                I enjoy turning ideas into usable products, learning new technologies and strengthening my problem-solving skills.
              </p>

              <div className="stats">
                <div><strong>8.80</strong><small>CGPA / 10</small></div>
                <div><strong>300+</strong><small>LeetCode problems</small></div>
              </div>
            </div>
          </div>
        </section>

        <section className="section" id="skills">
          <div className="section-heading">
            <span>02 / TOOLKIT</span>
            <h2>Technical <em>skills.</em></h2>
            <p>Technologies I use to design, build and improve software.</p>
          </div>

          <div className="skill-grid">
            {skills.map(([cat, items]: any, i) => (
              <motion.div
                className="skill-card"
                key={cat}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.06 }}
              >
                <span className="skill-index">0{i + 1}</span>
                <h3>{cat}</h3>
                <div className="chips">
                  {items.map((s: string) => (
                    <span className="chip" key={s}>{s}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="section projects-section" id="projects">
          <div className="section-heading">
            <span>03 / SELECTED WORK</span>
            <h2>Things I've <em>built.</em></h2>
            <p>A selection of projects across AI/ML, full-stack and software development.</p>
          </div>

          <div className="featured-grid">
            {featured.map((p, i) => (
              <motion.article
                className={`project-card ${i === 0 ? 'project-featured' : ''}`}
                key={p.name}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07 }}
              >
                <div className="project-top">
                  <span>{p.tag}</span>
                  <a href={p.url} target="_blank" rel="noreferrer" aria-label={`Open ${p.name} on GitHub`}>
                    <ArrowUpRight />
                  </a>
                </div>

                <div className="project-number">0{i + 1}</div>
                <h3>{p.name}</h3>
                <p>{p.desc}</p>

                <div className="chips">
                  {p.stack.map(s => (
                    <span className="chip" key={s}>{s}</span>
                  ))}
                </div>

                <a className="text-link" href={p.url} target="_blank" rel="noreferrer">
                  View source code <ExternalLink size={14} />
                </a>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="section" id="experience">
          <div className="section-heading">
            <span>04 / EXPERIENCE</span>
            <h2>Where I learned <em>by doing.</em></h2>
          </div>

          <div className="timeline">
            <div className="timeline-item">
              <div className="timeline-date">DEC 2024 · MADURAI</div>
              <div>
                <h3>Java Developer Intern</h3>
                <h4>Kevell Corp</h4>
                <ul>
                  <li>Developed Java backend modules using JDBC and MySQL for database-driven applications.</li>
                  <li>Implemented CRUD operations and SQL queries, with attention to data access efficiency.</li>
                  <li>Applied OOP principles, debugging, unit testing and peer code reviews to deliver maintainable software.</li>
                </ul>
                <div className="chips">
                  <span className="chip">Java</span>
                  <span className="chip">JDBC</span>
                  <span className="chip">MySQL</span>
                  <span className="chip">OOP</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section compact-section" id="education">
          <div className="section-heading">
            <span>05 / EDUCATION</span>
            <h2>Academic <em>foundation.</em></h2>
          </div>

          <div className="education-card">
            <GraduationCap />
            <div>
              <h3>B.Tech in Information Technology</h3>
              <p>Velammal College of Engineering and Technology · Anna University</p>
              <span>September 2023 – Present · Expected 2027</span>
            </div>
            <strong>8.80 <small>/ 10 CGPA</small></strong>
          </div>
        </section>

        <section className="section" id="achievements">
          <div className="section-heading">
            <span>06 / RECOGNITION</span>
            <h2>Milestones & <em>achievements.</em></h2>
          </div>

          <div className="achievement-list">
            {achievements.map((a, i) => (
              <div className="achievement" key={a}>
                <Award />
                <span className="achievement-no">0{i + 1}</span>
                <p>{a}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="section research-section" id="research">
          <div className="section-heading">
            <span>07 / RESEARCH</span>
            <h2>Ideas into <em>research.</em></h2>
          </div>

          <article className="research-card">
            <span className="eyebrow-text">IEEE · MAY 2026</span>
            <h3>Perfect Eye Makeup by AI: Style Based on Your Eye Shape</h3>
            <p>
              AI-based eye-shape classification and personalized makeup recommendations using YOLOv8,
              computer vision and deep learning.
            </p>
            <span className="chip">Published research</span>
            <p className="muted">Add the official IEEE paper URL here when available.</p>
          </article>
        </section>

        <section className="section" id="certifications">
          <div className="section-heading">
            <span>08 / LEARNING</span>
            <h2>Certifications & <em>learning.</em></h2>
            <p>Courses and credentials listed in my resume and profile.</p>
          </div>

          <div className="cert-grid">
            {certifications.map(([name, issuer, date], i) => (
              <article className="cert-card" key={name}>
                <span className="cert-no">CERT / 0{i + 1}</span>
                <h3>{name}</h3>
                <p>{issuer}</p>
                <small>{date}</small>
              </article>
            ))}
          </div>

          <p className="muted note">
            Credential verification URLs can be added when the individual certificate links are available.
          </p>
        </section>

        <section className="section coding-section" id="coding">
          <div className="section-heading">
            <span>09 / PROBLEM SOLVING</span>
            <h2>Code. Practice. <em>Improve.</em></h2>
          </div>

          <div className="coding-card">
            <div>
              <Code2 />
              <h3>LeetCode</h3>
              <p>300+ Data Structures and Algorithms problems solved.</p>
            </div>
            <a className="btn secondary" href="https://leetcode.com/" target="_blank" rel="noreferrer">
              Find my profile <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="github-activity">
            <div>
              <Code2 />
              <div>
                <h3>GitHub</h3>
                <p>Explore my code, projects and development work.</p>
              </div>
            </div>
            <a className="btn secondary" href={`${GITHUB}?tab=overview`} target="_blank" rel="noreferrer">
              View GitHub <ArrowUpRight size={16} />
            </a>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <span className="eyebrow-text">10 / GET IN TOUCH</span>
          <h2>Have an interesting idea?<br /><em>Let's build something.</em></h2>
          <p>I'm open to software development, backend, full-stack and AI/ML opportunities.</p>

          <a className="btn primary" href={`mailto:${EMAIL}`}>
            Say hello <Mail size={16} />
          </a>

          <div className="contact-links">
            <a href={LINKEDIN} target="_blank" rel="noreferrer">
              <BriefcaseBusiness /> LinkedIn
            </a>
            <a href={GITHUB} target="_blank" rel="noreferrer">
              <Code2 /> GitHub
            </a>
            <a href={`mailto:${EMAIL}`}>
              <Mail /> {EMAIL}
            </a>
          </div>
        </section>
      </main>

      <footer>
        <a className="brand" href="#home">POORNA<span>.DEV</span></a>
        <p>Designed & built with curiosity by Poorna Devi K G.</p>
        <span>© {new Date().getFullYear()} · All rights reserved.</span>
      </footer>
    </div>
  );
}

export default App;
