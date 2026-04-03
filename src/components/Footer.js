import styles from './Footer.module.css';

export default function Footer() {
  return (
    <footer id="contact" className={`${styles.footer} container`}>
      <div className={`${styles.contactBox} glass-effect`}>
        <div className={styles.info}>
          <h2 className={styles.title}>Let's Connect</h2>
          <p className={styles.subtitle}>Open for opportunities and collaborations.</p>

          <div className={styles.contactDetails}>
            <a href="mailto:palkeshprajapati982005@gmail.com" className={styles.contactLink}>
              <span>📧</span> palkeshprajapati88@gmail.com
            </a>
            <a href="tel:+918435152009" className={styles.contactLink}>
              <span>📱</span> +91 8435152009
            </a>
          </div>
        </div>

        <div className={styles.social}>
          <h3>Social Profiles</h3>
          <div className={styles.socialLinks}>
            <a href="https://github.com/PalkeshPrajapati" target="_blank" rel="noopener noreferrer" className={styles.badge}>
              GitHub
            </a>
            <a href="https://www.linkedin.com/in/palkesh-prajapati-197810307/" target="_blank" rel="noopener noreferrer" className={styles.badge}>
              LinkedIn
            </a>
            <a href="https://leetcode.com/u/PalkeshPrajapati/" target="_blank" rel="noopener noreferrer" className={styles.badge}>
              LeetCode
            </a>
          </div>
        </div>
      </div>

      <div className={styles.bottomBar}>
        <p>&copy; {new Date().getFullYear()} Palkesh Prajapati. Built with Next.js.</p>
      </div>
    </footer>
  );
}
