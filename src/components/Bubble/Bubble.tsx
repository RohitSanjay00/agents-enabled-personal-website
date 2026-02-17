import { motion } from 'framer-motion';
import styles from './Bubble.module.css';

interface BubbleProps {
  label: string;
  href: string;
}

export const Bubble = ({ label, href }: BubbleProps) => {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <motion.a
      href={href}
      className={styles.bubble}
      onClick={handleClick}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: [0.4, 0, 0.2, 1] }}
    >
      <span className={styles.label}>{label}</span>
    </motion.a>
  );
};
