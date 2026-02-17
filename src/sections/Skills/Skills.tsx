import { motion } from 'framer-motion';
import styles from './Skills.module.css';
import { SkillConstellation } from '../../components/SkillConstellation';

export const Skills = () => {
  return (
    <section id="skills" className={styles.section}>
      <motion.div 
        className={styles.header}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className={styles.overline}>Expertise</span>
        <h2 className={styles.heading}>My Skills</h2>
        <p className={styles.subtitle}>
          An interconnected network of my technical and professional capabilities
        </p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1, delay: 0.3 }}
        style={{ width: '100%' }}
      >
        <SkillConstellation />
      </motion.div>
    </section>
  );
};
