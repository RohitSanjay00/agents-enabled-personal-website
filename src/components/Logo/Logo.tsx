import { motion } from 'framer-motion';
import styles from './Logo.module.css';

interface LogoProps {
  text: string;
}

export const Logo = ({ text }: LogoProps) => {
  return (
    <motion.span
      className={styles.logo}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6, delay: 0.8, ease: [0.4, 0, 0.2, 1] }}
    >
      {text}
    </motion.span>
  );
};
