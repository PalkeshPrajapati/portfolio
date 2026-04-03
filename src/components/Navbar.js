import styles from './Navbar.module.css';
import Link from 'next/link';

export default function Navbar() {
  return (
    <nav className={`${styles.navbar} glass-effect`}>
      <div className={`${styles.navContainer} container`}>
        <div className={styles.logo}>
          <Link href="/">
            <span className="gradient-text">Palkesh P.</span>
          </Link>
        </div>
        <ul className={styles.navLinks}>
          <li><Link href="#about">About</Link></li>
          <li><Link href="#education">Education</Link></li>
          <li><Link href="#projects">Projects</Link></li>
          <li><Link href="#contact">Contact</Link></li>
        </ul>
      </div>
    </nav>
  );
}
