import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import styles from './PathJourney.module.css';

interface JourneyEvent {
  year: number;
  month?: string;
  title: string;
  description: string;
  icon: string;
}

interface PathJourneyProps {
  events: JourneyEvent[];
}

export const PathJourney = ({ events }: PathJourneyProps) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start center", "end center"]
  });

  // Path draws as you scroll
  const pathLength = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div ref={containerRef} className={styles.container}>
      {/* Central Path Line */}
      <div className={styles.pathLine}>
        <motion.div 
          className={styles.pathProgress}
          style={{ scaleY: pathLength }}
        />
      </div>

      {/* Milestones */}
      <div className={styles.milestones}>
        {events.map((event, index) => {
          const isLeft = index % 2 === 0;
          
          return (
            <motion.div
              key={index}
              className={`${styles.milestone} ${isLeft ? styles.milestoneLeft : styles.milestoneRight}`}
              initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ 
                duration: 0.6, 
                delay: 0.1,
                ease: [0.4, 0, 0.2, 1]
              }}
            >
              {/* Node */}
              <motion.div 
                className={styles.node}
                initial={{ scale: 0 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.2 }}
                whileHover={{ scale: 1.2 }}
              >
                <span className={styles.nodeIcon}>{event.icon}</span>
                <div className={styles.nodeGlow} />
              </motion.div>

              {/* Connector Line */}
              <div className={styles.connector} />

              {/* Content Card */}
              <motion.div 
                className={styles.card}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
              >
                <div className={styles.cardHeader}>
                  <span className={styles.year}>{event.year}</span>
                  {event.month && <span className={styles.month}>{event.month}</span>}
                </div>
                <h3 className={styles.title}>{event.title}</h3>
                <p className={styles.description}>{event.description}</p>
              </motion.div>
            </motion.div>
          );
        })}
      </div>

      {/* Progress Indicator */}
      <motion.div 
        className={styles.progressContainer}
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <div className={styles.progressBar}>
          <motion.div 
            className={styles.progressFill}
            style={{ scaleY: scrollYProgress }}
          />
        </div>
      </motion.div>
    </div>
  );
};
