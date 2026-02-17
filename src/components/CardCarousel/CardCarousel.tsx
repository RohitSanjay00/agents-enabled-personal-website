import { useState, useEffect, useCallback } from 'react';
import { motion, useAnimationControls } from 'framer-motion';
import { ProfileCard } from '../ProfileCard';
import styles from './CardCarousel.module.css';

interface Card {
  id: number;
  title: string;
  description: string;
  color: string;
  icon: string;
}

interface CardCarouselProps {
  cards: Card[];
}

export const CardCarousel = ({ cards }: CardCarouselProps) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [displayIndex, setDisplayIndex] = useState(0);
  const controls = useAnimationControls();
  const cardWidth = 380;
  const gap = 24;
  const slideWidth = cardWidth + gap;
  const totalCards = cards.length;
  
  // Create multiple copies for truly seamless infinite scroll
  const extendedCards = [...cards, ...cards, ...cards, ...cards, ...cards];
  const offset = totalCards * 2; // Start in the middle set

  const handlePrev = useCallback(async () => {
    const newIndex = currentIndex - 1;
    const newDisplayIndex = ((newIndex % totalCards) + totalCards) % totalCards;
    
    setCurrentIndex(newIndex);
    setDisplayIndex(newDisplayIndex);
    
    await controls.start({
      x: -(offset + newIndex) * slideWidth,
      transition: { type: "spring", stiffness: 300, damping: 30 }
    });
    
    // Seamlessly reset position if we go too far back
    if (newIndex < -totalCards) {
      setCurrentIndex(prev => prev + totalCards);
      controls.set({ x: -(offset + newIndex + totalCards) * slideWidth });
    }
  }, [currentIndex, totalCards, slideWidth, offset, controls]);

  const handleNext = useCallback(async () => {
    const newIndex = currentIndex + 1;
    const newDisplayIndex = newIndex % totalCards;
    
    setCurrentIndex(newIndex);
    setDisplayIndex(newDisplayIndex);
    
    await controls.start({
      x: -(offset + newIndex) * slideWidth,
      transition: { type: "spring", stiffness: 300, damping: 30 }
    });
    
    // Seamlessly reset position if we go too far forward
    if (newIndex > totalCards * 2) {
      setCurrentIndex(prev => prev - totalCards);
      controls.set({ x: -(offset + newIndex - totalCards) * slideWidth });
    }
  }, [currentIndex, totalCards, slideWidth, offset, controls]);

  // Set initial position
  useEffect(() => {
    controls.set({ x: -offset * slideWidth });
  }, [controls, offset, slideWidth]);

  return (
    <div className={styles.container}>
      <div className={styles.carouselWrapper}>
        <motion.div 
          className={styles.cardsContainer}
          animate={controls}
          initial={{ x: -offset * slideWidth }}
        >
          {extendedCards.map((card, index) => (
            <ProfileCard 
              key={`${card.id}-${index}`}
              {...card}
              index={index}
            />
          ))}
        </motion.div>
      </div>

      <div className={styles.navigation}>
        <button 
          className={styles.arrowButton}
          onClick={handlePrev}
          aria-label="Previous card"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M15 18l-6-6 6-6" />
          </svg>
        </button>
        
        <div className={styles.indicators}>
          {cards.map((_, idx) => (
            <button
              key={idx}
              className={`${styles.indicator} ${idx === displayIndex ? styles.indicatorActive : ''}`}
              onClick={() => {
                const diff = idx - displayIndex;
                const newIndex = currentIndex + diff;
                setCurrentIndex(newIndex);
                setDisplayIndex(idx);
                controls.start({
                  x: -(offset + newIndex) * slideWidth,
                  transition: { type: "spring", stiffness: 300, damping: 30 }
                });
              }}
              aria-label={`Go to slide ${idx + 1}`}
            />
          ))}
        </div>
        
        <button 
          className={styles.arrowButton}
          onClick={handleNext}
          aria-label="Next card"
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M9 18l6-6-6-6" />
          </svg>
        </button>
      </div>
    </div>
  );
};
