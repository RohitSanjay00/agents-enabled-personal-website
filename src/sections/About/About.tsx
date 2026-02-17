import { motion } from 'framer-motion';
import { ScrollReveal } from '../../components/ScrollReveal';
import styles from './About.module.css';

export const About = () => {
  return (
    <section id="about" className={styles.about}>
      <ScrollReveal>
        <div className={styles.container}>
          <motion.span 
            className={styles.overline}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          >
            About me
          </motion.span>
          
          <motion.h2 
            className={styles.heading}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.1, ease: [0.4, 0, 0.2, 1] }}
          >
            Building digital experiences
          </motion.h2>
          
          <motion.p 
            className={styles.description}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          >
            I'm [Your Name], a creator who believes in the power of simplicity. 
            This space is a reflection of my thoughts, work, and the things that inspire me. 
            Currently building something new — stay tuned.
          </motion.p>
          
          <motion.div 
            className={styles.placeholder}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <span className={styles.placeholderText}>
              More content coming soon
            </span>
          </motion.div>
        </div>
      </ScrollReveal>
    </section>
  );
};
