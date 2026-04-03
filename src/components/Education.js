import styles from './Education.module.css';

const educationData = [
  {
    title: 'Graduation (B.Tech, Information Technology)',
    institution: 'SGSITS, Indore (RGPV)',
    year: '2024 - 2027',
    score: '7.88 CGPA (Current)',
    description: 'Pursuing degree with focus on modern web tech and system architectures.'
  },
  {
    title: 'Diploma in Information Technology',
    institution: 'Gov. Poly. Coll., Ujjain (RGPV)',
    year: '2021 - 2024',
    score: '8.72 CGPA',
    description: 'Secured First Division with distinction. Elected as President of Student Council (2023-24).'
  },
  {
    title: '10th Standard',
    institution: 'The Divine H.S.S. Ujjain (MPBSC)',
    year: '2021',
    score: '83.83%',
    description: 'Completed secondary education with solid foundation in logic and mathematics.'
  }
];

const achievements = [
  "Secured First Division with distinction in Diploma (IT) from Ujjain Polytechnic College (2024)",
  "Elected as President of Student Council, showcasing academic leadership (2023-24)",
  "Secured a rank of 163 in DTE lateral entry counseling (2024)"
];

export default function Education() {
  return (
    <section id="education" className={`${styles.education} section-padding container`}>
      <h2 className={styles.sectionTitle}>
        <span className="gradient-text">Academic Journey</span>
      </h2>
      
      <div className={styles.contentWrapper}>
        <div className={styles.timeline}>
          {educationData.map((item, index) => (
            <div key={index} className={`${styles.timelineItem} glass-effect`}>
              <div className={styles.timelineDot}></div>
              <div className={styles.timelineContent}>
                <h3 className={styles.title}>{item.title}</h3>
                <h4 className={styles.institution}>{item.institution}</h4>
                <div className={styles.meta}>
                  <span className={styles.year}>{item.year}</span>
                  <span className={styles.score}>{item.score}</span>
                </div>
                <p className={styles.description}>{item.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className={styles.achievements}>
          <h3 className={styles.subHeading}>Key Achievements</h3>
          <ul className={styles.achievementList}>
            {achievements.map((item, index) => (
              <li key={index} className={`${styles.achievementItem} glass-effect`}>
                <span className={styles.icon}>🎯</span>
                <p>{item}</p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
