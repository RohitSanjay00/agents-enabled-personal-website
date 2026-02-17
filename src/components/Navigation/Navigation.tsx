import { motion, useScroll, useTransform } from 'framer-motion';
import { Bubble } from '../Bubble';
import { Logo } from '../Logo';
import styles from './Navigation.module.css';

export const Navigation = () => {
  const { scrollY } = useScroll();

  const navBackground = useTransform(
    scrollY,
    [0, 100],
    ['rgba(0, 0, 0, 0)', 'rgba(0, 0, 0, 0.8)']
  );
  
  const backdropBlur = useTransform(
    scrollY,
    [0, 100],
    ['blur(0px)', 'blur(20px)']
  );
  
  const borderOpacity = useTransform(
    scrollY,
    [0, 100],
    ['rgba(51, 51, 51, 0)', 'rgba(51, 51, 51, 0.5)']
  );

  return (
    <motion.nav
      className={styles.nav}
      style={{
        backgroundColor: navBackground,
        backdropFilter: backdropBlur,
        borderBottom: `1px solid ${borderOpacity}`
      }}
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, delay: 0.5, ease: [0.4, 0, 0.2, 1] }}
    >
      <div className={styles.content}>
        <Bubble label="About me" href="#whoami" />
        <Logo text="ABC" />
      </div>
    </motion.nav>
  );
};
