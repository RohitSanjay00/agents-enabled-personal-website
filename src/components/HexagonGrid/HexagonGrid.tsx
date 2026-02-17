import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './HexagonGrid.module.css';

interface Skill {
  id: string;
  name: string;
  level: number;
  category: string;
  icon: string;
  color: string;
}

const skills: Skill[] = [
  // Core ML/AI
  { id: 'python', name: 'Python', level: 95, category: 'Core ML/AI', icon: '🐍', color: '#3776AB' },
  { id: 'ml', name: 'Machine Learning', level: 90, category: 'Core ML/AI', icon: '🧠', color: '#FF6B6B' },
  { id: 'deeplearning', name: 'Deep Learning', level: 88, category: 'Core ML/AI', icon: '🔮', color: '#9B59B6' },
  { id: 'llms', name: 'LLMs', level: 85, category: 'Core ML/AI', icon: '💬', color: '#10B981' },
  { id: 'transformers', name: 'Transformers', level: 82, category: 'Core ML/AI', icon: '⚡', color: '#F59E0B' },
  { id: 'nlp', name: 'NLP', level: 78, category: 'Core ML/AI', icon: '📝', color: '#EC4899' },
  
  // Data & Analytics
  { id: 'dataanalysis', name: 'Data Analysis', level: 85, category: 'Data & Analytics', icon: '📊', color: '#3B82F6' },
  { id: 'timeseries', name: 'Time Series', level: 88, category: 'Data & Analytics', icon: '📈', color: '#8B5CF6' },
  { id: 'causal', name: 'Causal Inference', level: 75, category: 'Data & Analytics', icon: '🔗', color: '#14B8A6' },
  { id: 'sql', name: 'SQL', level: 82, category: 'Data & Analytics', icon: '🗄️', color: '#F97316' },
  
  // Engineering & Systems
  { id: 'systemdesign', name: 'System Design', level: 80, category: 'Engineering', icon: '🏗️', color: '#6366F1' },
  { id: 'cloud', name: 'Cloud/AWS', level: 78, category: 'Engineering', icon: '☁️', color: '#F59E0B' },
  { id: 'iot', name: 'IoT', level: 82, category: 'Engineering', icon: '📡', color: '#10B981' },
  
  // Production & Deployment
  { id: 'mlops', name: 'MLOps', level: 75, category: 'Production', icon: '🚀', color: '#EF4444' },
  { id: 'docker', name: 'Docker/K8s', level: 72, category: 'Production', icon: '🐳', color: '#3B82F6' },
  { id: 'cicd', name: 'CI/CD', level: 70, category: 'Production', icon: '🔄', color: '#10B981' },
  
  // Tools & Languages
  { id: 'git', name: 'Git', level: 88, category: 'Tools', icon: '🌲', color: '#F97316' },
  { id: 'cpp', name: 'C++', level: 70, category: 'Tools', icon: '⚙️', color: '#3B82F6' },
  
  // Soft Skills
  { id: 'leadership', name: 'Leadership', level: 78, category: 'Soft Skills', icon: '👥', color: '#8B5CF6' },
  { id: 'communication', name: 'Communication', level: 85, category: 'Soft Skills', icon: '💬', color: '#EC4899' },
];

const categories = ['All', 'Core ML/AI', 'Data & Analytics', 'Engineering', 'Production', 'Tools', 'Soft Skills'];

export const HexagonGrid = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);

  const filteredSkills = selectedCategory === 'All' 
    ? skills 
    : skills.filter(s => s.category === selectedCategory);

  // Arrange skills in honeycomb pattern
  const getHexPosition = (index: number) => {
    const cols = 5;
    const row = Math.floor(index / cols);
    const col = index % cols;
    const offsetX = row % 2 === 1 ? 50 : 0;
    return {
      x: col * 110 + offsetX,
      y: row * 95
    };
  };

  return (
    <div className={styles.container}>
      {/* Category Filter */}
      <div className={styles.filterBar}>
        {categories.map((cat) => (
          <button
            key={cat}
            className={`${styles.filterButton} ${selectedCategory === cat ? styles.filterActive : ''}`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Hexagon Grid */}
      <div className={styles.grid}>
        <AnimatePresence mode="popLayout">
          {filteredSkills.map((skill, index) => {
            const pos = getHexPosition(index);
            const isHovered = hoveredSkill === skill.id;
            
            return (
              <motion.div
                key={skill.id}
                className={styles.hexWrapper}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ 
                  opacity: 1, 
                  scale: isHovered ? 1.1 : 1,
                  x: pos.x,
                  y: pos.y
                }}
                exit={{ opacity: 0, scale: 0 }}
                transition={{ 
                  duration: 0.4, 
                  delay: index * 0.03,
                  type: "spring",
                  stiffness: 200
                }}
                layout
                onMouseEnter={() => setHoveredSkill(skill.id)}
                onMouseLeave={() => setHoveredSkill(null)}
                onClick={() => setSelectedSkill(skill)}
              >
                <div 
                  className={styles.hexagon}
                  style={{ 
                    background: `linear-gradient(135deg, ${skill.color}20 0%, ${skill.color}40 100%)`,
                    borderColor: `${skill.color}60`
                  }}
                >
                  <div className={styles.hexContent}>
                    <span className={styles.hexIcon}>{skill.icon}</span>
                    <span className={styles.hexName}>{skill.name}</span>
                    <div className={styles.hexLevel}>
                      <div 
                        className={styles.hexLevelBar}
                        style={{ width: `${skill.level}%`, background: skill.color }}
                      />
                    </div>
                    <span className={styles.hexPercent}>{skill.level}%</span>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </AnimatePresence>
      </div>

      {/* Detail Modal */}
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
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: "spring", stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              style={{ borderColor: `${selectedSkill.color}40` }}
            >
              <button 
                className={styles.closeButton}
                onClick={() => setSelectedSkill(null)}
              >
                ×
              </button>
              
              <div 
                className={styles.modalIcon}
                style={{ background: `${selectedSkill.color}20` }}
              >
                {selectedSkill.icon}
              </div>
              
              <h3 className={styles.modalName}>{selectedSkill.name}</h3>
              <p className={styles.modalCategory}>{selectedSkill.category}</p>
              
              <div className={styles.modalLevel}>
                <div className={styles.modalLevelHeader}>
                  <span>Proficiency</span>
                  <span style={{ color: selectedSkill.color }}>{selectedSkill.level}%</span>
                </div>
                <div className={styles.modalLevelBar}>
                  <motion.div 
                    className={styles.modalLevelFill}
                    initial={{ width: 0 }}
                    animate={{ width: `${selectedSkill.level}%` }}
                    transition={{ duration: 0.5, delay: 0.2 }}
                    style={{ background: `linear-gradient(90deg, ${selectedSkill.color}, ${selectedSkill.color}80)` }}
                  />
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
