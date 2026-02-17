import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';
import { CardCarousel } from '../../components/CardCarousel';
import styles from './WhoAmI.module.css';

const cards = [
  {
    id: 1,
    title: 'Card 1',
    description: 'Add your first role, identity, or passion here. Describe what makes you unique.',
    color: '#FF6B6B',
    icon: '🎯'
  },
  {
    id: 2,
    title: 'Card 2',
    description: 'Add your second role, identity, or passion here. Another aspect of who you are.',
    color: '#4ECDC4',
    icon: '💡'
  },
  {
    id: 3,
    title: 'Card 3',
    description: 'Add your third role, identity, or passion here. What else defines you?',
    color: '#FFE66D',
    icon: '⭐'
  },
  {
    id: 4,
    title: 'Card 4',
    description: 'Add your fourth role, identity, or passion here. Show another side of yourself.',
    color: '#95E1D3',
    icon: '🌟'
  },
  {
    id: 5,
    title: 'Card 5',
    description: 'Add your fifth role, identity, or passion here. Keep showcasing your uniqueness.',
    color: '#F38181',
    icon: '🔥'
  },
  {
    id: 6,
    title: 'Card 6',
    description: 'Add your sixth role, identity, or passion here. What else are you passionate about?',
    color: '#9B59B6',
    icon: '💎'
  },
  {
    id: 7,
    title: 'Card 7',
    description: 'Add your seventh role, identity, or passion here. The final piece of the puzzle.',
    color: '#E67E22',
    icon: '🎨'
  }
];

export const WhoAmI = () => {
  const sectionRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"]
  });

  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0]);
  const scale = useTransform(scrollYProgress, [0, 0.2], [0.9, 1]);
  const y = useTransform(scrollYProgress, [0, 0.2], [100, 0]);

  return (
    <motion.section 
      ref={sectionRef}
      id="whoami"
      className={styles.section}
      style={{ opacity }}
    >
      <motion.div 
        className={styles.header}
        style={{ scale, y }}
      >
        <motion.span 
          className={styles.overline}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Discover
        </motion.span>
        <motion.h2 
          className={styles.heading}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.1 }}
        >
          Who Am I?
        </motion.h2>
      </motion.div>

      <CardCarousel cards={cards} />
    </motion.section>
  );
};
