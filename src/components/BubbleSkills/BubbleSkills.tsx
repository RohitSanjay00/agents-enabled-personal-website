import { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './BubbleSkills.module.css';

interface Skill {
  id: string;
  name: string;
  level: number; // 1-10 scale
  category: string;
  icon: string;
  color: string;
}

const skillsData: Skill[] = [
  { id: 'python', name: 'Python', level: 10, category: 'Core', icon: '🐍', color: '#3776AB' },
  { id: 'ml', name: 'Machine Learning', level: 9, category: 'Core', icon: '🧠', color: '#FF6B6B' },
  { id: 'deeplearning', name: 'Deep Learning', level: 9, category: 'Core', icon: '🔮', color: '#9B59B6' },
  { id: 'llms', name: 'LLMs', level: 9, category: 'AI', icon: '💬', color: '#10B981' },
  { id: 'transformers', name: 'Transformers', level: 8, category: 'AI', icon: '⚡', color: '#F59E0B' },
  { id: 'nlp', name: 'NLP', level: 8, category: 'AI', icon: '📝', color: '#EC4899' },
  { id: 'dataanalysis', name: 'Data Analysis', level: 9, category: 'Data', icon: '📊', color: '#3B82F6' },
  { id: 'timeseries', name: 'Time Series', level: 9, category: 'Data', icon: '📈', color: '#8B5CF6' },
  { id: 'causal', name: 'Causal Inference', level: 8, category: 'Data', icon: '🔗', color: '#14B8A6' },
  { id: 'sql', name: 'SQL', level: 8, category: 'Data', icon: '🗄️', color: '#F97316' },
  { id: 'systemdesign', name: 'System Design', level: 8, category: 'Engineering', icon: '🏗️', color: '#6366F1' },
  { id: 'cloud', name: 'Cloud/AWS', level: 8, category: 'Engineering', icon: '☁️', color: '#F59E0B' },
  { id: 'iot', name: 'IoT', level: 8, category: 'Engineering', icon: '📡', color: '#10B981' },
  { id: 'mlops', name: 'MLOps', level: 8, category: 'Production', icon: '🚀', color: '#EF4444' },
  { id: 'docker', name: 'Docker/K8s', level: 7, category: 'Production', icon: '🐳', color: '#3B82F6' },
  { id: 'cicd', name: 'CI/CD', level: 7, category: 'Production', icon: '🔄', color: '#10B981' },
  { id: 'git', name: 'Git', level: 9, category: 'Tools', icon: '🌲', color: '#F97316' },
  { id: 'cpp', name: 'C++', level: 7, category: 'Tools', icon: '⚙️', color: '#3B82F6' },
  { id: 'leadership', name: 'Leadership', level: 8, category: 'Soft Skills', icon: '👥', color: '#8B5CF6' },
  { id: 'communication', name: 'Communication', level: 9, category: 'Soft Skills', icon: '💬', color: '#EC4899' },
];

// Generate random position that keeps bubbles within bounds
const generateRandomPosition = (index: number) => {
  const cols = 5;
  const baseX = (index % cols) * 20 + 10;
  const baseY = Math.floor(index / cols) * 25 + 15;
  
  // Add some randomness
  const randomX = (Math.random() - 0.5) * 10;
  const randomY = (Math.random() - 0.5) * 10;
  
  return {
    x: Math.max(5, Math.min(95, baseX + randomX)),
    y: Math.max(5, Math.min(95, baseY + randomY))
  };
};

export const BubbleSkills = () => {
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  // Memoize positions so they don't change on re-render
  const skillsWithPositions = useMemo(() => {
    return skillsData.map((skill, index) => ({
      ...skill,
      position: generateRandomPosition(index),
      size: 60 + (skill.level * 8) // Size based on proficiency (68-140px)
    }));
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.bubbleField}>
        {skillsWithPositions.map((skill, index) => {
          const isHovered = hoveredSkill === skill.id;
          
          return (
            <motion.div
              key={skill.id}
              className={styles.bubble}
              style={{
                left: `${skill.position.x}%`,
                top: `${skill.position.y}%`,
                width: skill.size,
                height: skill.size,
                background: `radial-gradient(circle at 30% 30%, ${skill.color}40 0%, ${skill.color}20 50%, ${skill.color}10 100%)`,
                borderColor: `${skill.color}50`,
                boxShadow: `0 0 ${20 + skill.level * 3}px ${skill.color}30, inset 0 0 20px ${skill.color}20`
              }}
              initial={{ scale: 0, opacity: 0 }}
              animate={{ 
                scale: isHovered ? 1.15 : 1, 
                opacity: 1,
                x: [0, Math.random() * 20 - 10, Math.random() * 20 - 10, 0],
                y: [0, Math.random() * 20 - 10, Math.random() * 20 - 10, 0],
              }}
              transition={{
                scale: { duration: 0.3 },
                opacity: { duration: 0.5, delay: index * 0.03 },
                x: {
                  duration: 8 + Math.random() * 4,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut"
                },
                y: {
                  duration: 10 + Math.random() * 4,
                  repeat: Infinity,
                  repeatType: "reverse",
                  ease: "easeInOut"
                }
              }}
              onMouseEnter={() => setHoveredSkill(skill.id)}
              onMouseLeave={() => setHoveredSkill(null)}
              onClick={() => setSelectedSkill(skill)}
            >
              <span className={styles.bubbleIcon}>{skill.icon}</span>
              <span className={styles.bubbleName}>{skill.name}</span>
              
              {/* Glow effect */}
              <div 
                className={styles.bubbleGlow}
                style={{ background: `radial-gradient(circle, ${skill.color}30 0%, transparent 70%)` }}
              />
            </motion.div>
          );
        })}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            className={styles.modalOverlay}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedSkill(null)}
          >
            <motion.div
              className={styles.modal}
              initial={{ scale: 0.8, opacity: 0, y: 50 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.8, opacity: 0, y: 50 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              onClick={(e) => e.stopPropagation()}
              style={{ borderColor: `${selectedSkill.color}40` }}
            >
              <button 
                className={styles.closeButton}
                onClick={() => setSelectedSkill(null)}
              >
                ×
              </button>
              
              <div className={styles.modalHeader}>
                <span 
                  className={styles.modalIcon}
                  style={{ background: `${selectedSkill.color}20` }}
                >
                  {selectedSkill.icon}
                </span>
                <h3 className={styles.modalName}>{selectedSkill.name}</h3>
                <span className={styles.modalCategory}>{selectedSkill.category}</span>
              </div>
              
              <div className={styles.proficiencySection}>
                <div className={styles.proficiencyLabel}>
                  <span>Proficiency</span>
                  <span 
                    className={styles.proficiencyValue}
                    style={{ color: selectedSkill.color }}
                  >
                    {selectedSkill.level}/10
                  </span>
                </div>
                
                {/* 1-10 Scale Display */}
                <div className={styles.scaleContainer}>
                  {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                    <motion.div
                      key={num}
                      className={`${styles.scaleDot} ${num <= selectedSkill.level ? styles.scaleDotActive : ''}`}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ delay: num * 0.05 }}
                      style={{
                        background: num <= selectedSkill.level ? selectedSkill.color : 'rgba(255,255,255,0.1)',
                        boxShadow: num <= selectedSkill.level ? `0 0 15px ${selectedSkill.color}60` : 'none'
                      }}
                    >
                      {num <= selectedSkill.level && (
                        <span className={styles.scaleNumber}>{num}</span>
                      )}
                    </motion.div>
                  ))}
                </div>
                
                {/* Proficiency Bar */}
                <div className={styles.proficiencyBarContainer}>
                  <div className={styles.proficiencyBar}>
                    <motion.div 
                      className={styles.proficiencyBarFill}
                      initial={{ width: 0 }}
                      animate={{ width: `${selectedSkill.level * 10}%` }}
                      transition={{ duration: 0.8, delay: 0.2 }}
                      style={{ 
                        background: `linear-gradient(90deg, ${selectedSkill.color}, ${selectedSkill.color}80)`,
                        boxShadow: `0 0 20px ${selectedSkill.color}50`
                      }}
                    />
                  </div>
                </div>
                
                <p className={styles.proficiencyDescription}>
                  {selectedSkill.level === 10 && "Master level - Can architect and lead complex implementations"}
                  {selectedSkill.level === 9 && "Expert level - Deep knowledge and extensive practical experience"}
                  {selectedSkill.level === 8 && "Advanced level - Strong competency with real-world applications"}
                  {selectedSkill.level === 7 && "Proficient level - Solid understanding and practical experience"}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      {/* Legend */}
      <div className={styles.legend}>
        <span className={styles.legendText}>Click any bubble to see proficiency</span>
      </div>
    </div>
  );
};
