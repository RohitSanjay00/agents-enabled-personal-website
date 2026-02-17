import { motion } from 'framer-motion';
import styles from './Journey.module.css';
import { PathJourney } from '../../components/PathJourney';

const timelineEvents = [
  {
    year: 2018,
    title: 'Your First Milestone',
    description: 'Describe a significant event or achievement that shaped your journey.',
    icon: '🎯'
  },
  {
    year: 2024,
    title: 'Your Second Milestone',
    description: 'Add another key moment in your personal or professional journey.',
    icon: '🚀'
  }
];

export const Journey = () => {
  return (
    <section id="journey" className={styles.section}>
      <motion.div 
        className={styles.header}
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
      >
        <span className={styles.overline}>Through the Years</span>
        <h2 className={styles.heading}>My Journey</h2>
        <p className={styles.subtitle}>
          A timeline of moments that shaped who I am today
        </p>
      </motion.div>

      <PathJourney events={timelineEvents} />
    </section>
  );
};
