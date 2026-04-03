'use client';

import styles from './Hero.module.css';

export default function Hero() {
  return (
    <section id="about" className={`${styles.hero} section-padding container`}>
      <div className={styles.heroContent}>
        <div className={styles.textContent}>
          <h2 className={styles.greeting}>Hello, I'm</h2>
          <h1 className={styles.title}>
            <span className="gradient-text">Palkesh Prajapati</span>
          </h1>
          <h3 className={styles.subtitle}>Web Developer & Tech Enthusiast</h3>
          <p className={styles.description}>
            Currently pursuing my degree at SGSITS, Indore. I specialize in building 
            full-stack web applications with Node.js, Next.js, and modern styling architectures. 
            Passionate about bringing ideas to life through robust, clean, and elegant code.
          </p>
          <div className={styles.ctaGroup}>
            <a href="#projects" className={styles.primaryBtn}>View Work</a>
            <a href="#contact" className={styles.secondaryBtn}>Contact Me</a>
          </div>
        </div>
        <div className={styles.imageContainer}>
          <div className={`${styles.imageWrapper} glass-effect`}>
            {/* User will replace this with their uploaded pic, placed small as requested */}
            <img src="/profile.jpg" alt="Palkesh Prajapati" className={styles.profileImg} 
              onError={(e) => { e.target.src = 'https://ui-avatars.com/api/?name=Palkesh+Prajapati&background=0D8ABC&color=fff&size=512' }} 
            />
          </div>
        </div>
      </div>
    </section>
  );
}
