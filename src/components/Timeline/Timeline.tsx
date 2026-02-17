import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './Timeline.module.css';

interface TimelineEvent {
  year: number;
  month?: string;
  title: string;
  description: string;
  icon: string;
}

interface TimelineProps {
  events: TimelineEvent[];
}

export const Timeline = ({ events }: TimelineProps) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const timelineRef = useRef<HTMLDivElement>(null);

  const handlePrev = () => {
    setActiveIndex(prev => Math.max(0, prev - 1));
  };

  const handleNext = () => {
    setActiveIndex(prev => Math.min(events.length - 1, prev + 1));
  };

  // Scroll active item into view
  useEffect(() => {
    if (timelineRef.current) {
      const activeItem = timelineRef.current.children[activeIndex] as HTMLElement;
      if (activeItem) {
        activeItem.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
      }
    }
  }, [activeIndex]);

  const activeEvent = events[activeIndex];

  return (
    <div className={styles.container}>
      {/* Year Navigation Bar */}
      <div className={styles.yearBar}>
        <button 
          className={styles.navButton}
          onClick={handlePrev}
          disabled={activeIndex === 0}
          aria-label="Previous year"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>

        <div className={styles.yearsTrack} ref={timelineRef}>
          {events.map((event, index) => (
            <motion.button
              key={index}
              className={`${styles.yearButton} ${index === activeIndex ? styles.yearButtonActive : ''}`}
              onClick={() => setActiveIndex(index)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
            >
              <span className={styles.yearLabel}>{event.year}</span>
              {event.month && <span className={styles.monthLabel}>{event.month}</span>}
            </motion.button>
          ))}
        </div>

        <button 
          className={styles.navButton}
          onClick={handleNext}
          disabled={activeIndex === events.length - 1}
          aria-label="Next year"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>

      {/* Progress Bar */}
      <div className={styles.progressBar}>
        <motion.div 
          className={styles.progressFill}
          initial={{ width: 0 }}
          animate={{ width: `${((activeIndex + 1) / events.length) * 100}%` }}
          transition={{ duration: 0.5, ease: [0.4, 0, 0.2, 1] }}
        />
      </div>

      {/* Event Display */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeIndex}
          className={styles.eventDisplay}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          transition={{ duration: 0.4, ease: [0.4, 0, 0.2, 1] }}
        >
          <div className={styles.iconWrapper}>
            <span className={styles.icon}>{activeEvent.icon}</span>
            <div className={styles.iconGlow} />
          </div>
          
          <div className={styles.content}>
            <div className={styles.yearBadge}>
              {activeEvent.year}
              {activeEvent.month && <span className={styles.monthBadge}>{activeEvent.month}</span>}
            </div>
            <h3 className={styles.eventTitle}>{activeEvent.title}</h3>
            <p className={styles.eventDescription}>{activeEvent.description}</p>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Event Counter */}
      <div className={styles.counter}>
        <span className={styles.counterCurrent}>{String(activeIndex + 1).padStart(2, '0')}</span>
        <span className={styles.counterDivider}>/</span>
        <span className={styles.counterTotal}>{String(events.length).padStart(2, '0')}</span>
      </div>
    </div>
  );
};
