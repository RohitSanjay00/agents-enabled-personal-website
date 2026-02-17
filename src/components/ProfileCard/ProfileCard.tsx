import { motion } from 'framer-motion';
import styles from './ProfileCard.module.css';

interface ProfileCardProps {
  title: string;
  description: string;
  color: string;
  icon: string;
  index: number;
}

export const ProfileCard = ({ title, description, color, icon, index }: ProfileCardProps) => {
  return (
    <motion.div
      className={styles.card}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ 
        duration: 0.6, 
        delay: index * 0.1,
        ease: [0.4, 0, 0.2, 1]
      }}
      whileHover={{ 
        y: -10,
        transition: { duration: 0.3 }
      }}
    >
      <div 
        className={styles.cardInner}
        style={{ backgroundColor: color }}
      >
        <div className={styles.icon}>{icon}</div>
        <h3 className={styles.title}>{title}</h3>
        <p className={styles.description}>{description}</p>
        <div className={styles.glow} style={{ backgroundColor: color }} />
      </div>
    </motion.div>
  );
};
