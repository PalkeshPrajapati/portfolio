import styles from './Projects.module.css';

const projectData = [
  {
    title: 'Employee Hub',
    date: '2023',
    mentor: 'Mr. Madan Solanki',
    description: 'An employee management system providing robust functionality for employee data and salary administration. Built with secure authentication using Passport.js.',
    tech: ['Node.js', 'Express.js', 'MongoDB', 'EJS', 'Passport.js'],
    link: '#'
  },
  {
    title: 'WhatsApp Chat Beautifier',
    date: 'June 2024',
    mentor: 'Self / Academic',
    description: 'A Next.js-based web app to parse and display exported WhatsApp .txt chats in a clean, readable UI. Implemented custom message parsing, date grouping, and sender color coding for an intuitive structured view.',
    tech: ['Next.js', 'React', 'JavaScript', 'CSS Modules'],
    link: '#'
  }
];

export default function Projects() {
  return (
    <section id="projects" className={`${styles.projects} section-padding container`}>
      <h2 className={styles.sectionTitle}>
        <span className="gradient-text">Technical Projects</span>
      </h2>
      
      <div className={styles.grid}>
        {projectData.map((project, idx) => (
          <div key={idx} className={`${styles.card} glass-effect`}>
            <div className={styles.cardHeader}>
              <h3 className={styles.title}>{project.title}</h3>
              <span className={styles.date}>{project.date}</span>
            </div>
            <p className={styles.mentor}>Under: {project.mentor}</p>
            <p className={styles.description}>{project.description}</p>
            <div className={styles.techStack}>
              {project.tech.map((tech, i) => (
                <span key={i} className={styles.techBadge}>{tech}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
