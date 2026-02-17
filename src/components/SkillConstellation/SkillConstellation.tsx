import { useState, useRef, useCallback, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import styles from './SkillConstellation.module.css';

interface Skill {
  id: string;
  name: string;
  level: number;
  category: string;
  icon: string;
  x: number;
  y: number;
}

interface Connection {
  from: string;
  to: string;
}

const defaultSkills: Skill[] = [
  { id: 'skill1', name: 'Skill 1', level: 9, category: 'Category', icon: '⭐', x: 30, y: 40 },
  { id: 'skill2', name: 'Skill 2', level: 8, category: 'Category', icon: '💡', x: 70, y: 40 },
  { id: 'skill3', name: 'Skill 3', level: 7, category: 'Category', icon: '🎯', x: 50, y: 70 },
];

const connections: Connection[] = [
  { from: 'skill1', to: 'skill2' },
  { from: 'skill2', to: 'skill3' },
  { from: 'skill1', to: 'skill3' },
];

const categoryColors: Record<string, string> = {
  'Category': '#3B82F6',
};

export const SkillConstellation = () => {
  const [skills, setSkills] = useState<Skill[]>(defaultSkills);
  const [hoveredSkill, setHoveredSkill] = useState<string | null>(null);
  const [selectedSkill, setSelectedSkill] = useState<Skill | null>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const getConnectedSkills = useCallback((skillId: string) => {
    const connected = new Set<string>();
    connections.forEach(conn => {
      if (conn.from === skillId) connected.add(conn.to);
      if (conn.to === skillId) connected.add(conn.from);
    });
    return connected;
  }, []);

  const connectedSkills = hoveredSkill ? getConnectedSkills(hoveredSkill) : new Set<string>();

  const handleNodeClick = useCallback((skill: Skill) => {
    setSelectedSkill(skill);
  }, []);

  const updateSkillPosition = useCallback((id: string, x: number, y: number) => {
    setSkills(prev => prev.map(skill => 
      skill.id === id ? { ...skill, x, y } : skill
    ));
  }, []);

  return (
    <div className={styles.container}>
      <div className={styles.constellation} ref={containerRef}>
        {/* Ambient particles */}
        <AmbientParticles />
        
        {/* SVG Connections */}
        <svg 
          className={styles.connections} 
          viewBox="0 0 100 100" 
          preserveAspectRatio="none"
        >
          <defs>
            <linearGradient id="lineGradient" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.1)" />
              <stop offset="50%" stopColor="rgba(255,255,255,0.3)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.1)" />
            </linearGradient>
          </defs>
          
          {connections.map((conn, idx) => {
            const fromSkill = skills.find(s => s.id === conn.from);
            const toSkill = skills.find(s => s.id === conn.to);
            if (!fromSkill || !toSkill) return null;

            const isHighlighted = hoveredSkill && 
              (conn.from === hoveredSkill || conn.to === hoveredSkill);

            return (
              <motion.line
                key={`${conn.from}-${conn.to}`}
                x1={fromSkill.x}
                y1={fromSkill.y}
                x2={toSkill.x}
                y2={toSkill.y}
                stroke={isHighlighted ? "url(#lineGradient)" : "rgba(255, 255, 255, 0.1)"}
                strokeWidth={isHighlighted ? 0.8 : 0.4}
                strokeLinecap="round"
                initial={{ pathLength: 0, opacity: 0 }}
                animate={{ 
                  pathLength: 1, 
                  opacity: isHighlighted ? 1 : 0.3
                }}
                transition={{ 
                  duration: 1.5, 
                  delay: idx * 0.02,
                  pathLength: { duration: 1, delay: idx * 0.02 }
                }}
              />
            );
          })}
        </svg>

        {/* Skill Nodes */}
        {skills.map((skill, index) => {
          const isHovered = hoveredSkill === skill.id;
          const isConnected = connectedSkills.has(skill.id);
          const isDimmed = !!hoveredSkill && !isHovered && !isConnected;
          const color = categoryColors[skill.category];

          return (
            <DraggableNode
              key={skill.id}
              skill={skill}
              index={index}
              isHovered={isHovered}
              isDimmed={isDimmed}
              color={color}
              containerRef={containerRef}
              onHover={setHoveredSkill}
              onClick={() => handleNodeClick(skill)}
              onUpdatePosition={updateSkillPosition}
            />
          );
        })}
      </div>

      {/* Detail Panel */}
      <AnimatePresence>
        {selectedSkill && (
          <motion.div
            className={styles.detailPanel}
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ duration: 0.4, ease: [0.23, 1, 0.32, 1] }}
          >
            <button 
              className={styles.closeButton}
              onClick={() => setSelectedSkill(null)}
            >
              ×
            </button>
            
            <motion.div 
              className={styles.detailHeader}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
            >
              <motion.span 
                className={styles.detailIcon}
                initial={{ scale: 0, rotate: -180 }}
                animate={{ scale: 1, rotate: 0 }}
                transition={{ delay: 0.15, type: "spring", stiffness: 200 }}
                style={{ 
                  background: `linear-gradient(135deg, ${categoryColors[selectedSkill.category]}30 0%, ${categoryColors[selectedSkill.category]}15 100%)`,
                  borderColor: `${categoryColors[selectedSkill.category]}60`,
                  boxShadow: `0 0 30px ${categoryColors[selectedSkill.category]}40`
                }}
              >
                {selectedSkill.icon}
              </motion.span>
              <h3 className={styles.detailName}>{selectedSkill.name}</h3>
              <span 
                className={styles.detailCategory}
                style={{ color: categoryColors[selectedSkill.category] }}
              >
                {selectedSkill.category}
              </span>
            </motion.div>
            
            <motion.div 
              className={styles.detailProficiency}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
            >
              <div className={styles.proficiencyHeader}>
                <span>Proficiency</span>
                <span className={styles.proficiencyValue}>{selectedSkill.level}/10</span>
              </div>
              
              <div className={styles.scale}>
                {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map((num) => (
                  <motion.div
                    key={num}
                    className={`${styles.scaleDot} ${num <= selectedSkill.level ? styles.scaleDotActive : ''}`}
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    transition={{ delay: 0.25 + num * 0.03, type: "spring" }}
                    style={{
                      background: num <= selectedSkill.level ? categoryColors[selectedSkill.category] : 'rgba(255,255,255,0.1)',
                      boxShadow: num <= selectedSkill.level ? `0 0 10px ${categoryColors[selectedSkill.category]}` : 'none'
                    }}
                  >
                    {num}
                  </motion.div>
                ))}
              </div>
              
              <div className={styles.progressBar}>
                <motion.div 
                  className={styles.progressBarFill}
                  initial={{ width: 0, opacity: 0 }}
                  animate={{ width: `${selectedSkill.level * 10}%`, opacity: 1 }}
                  transition={{ duration: 0.8, delay: 0.3, ease: "easeOut" }}
                  style={{ 
                    background: `linear-gradient(90deg, ${categoryColors[selectedSkill.category]}, ${categoryColors[selectedSkill.category]}80)`,
                    boxShadow: `0 0 20px ${categoryColors[selectedSkill.category]}`
                  }}
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

// Ambient floating particles in background
const AmbientParticles = () => {
  const particles = useMemo(() => {
    return Array.from({ length: 20 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      y: Math.random() * 100,
      size: Math.random() * 3 + 1,
      duration: Math.random() * 20 + 10,
      delay: Math.random() * 5,
    }));
  }, []);

  return (
    <div className={styles.ambientParticles}>
      {particles.map((particle) => (
        <motion.div
          key={particle.id}
          className={styles.particle}
          style={{
            left: `${particle.x}%`,
            top: `${particle.y}%`,
            width: particle.size,
            height: particle.size,
          }}
          animate={{
            y: [0, -30, 0],
            x: [0, Math.random() * 20 - 10, 0],
            opacity: [0.2, 0.6, 0.2],
            scale: [1, 1.5, 1],
          }}
          transition={{
            duration: particle.duration,
            delay: particle.delay,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        />
      ))}
    </div>
  );
};

// Draggable node component using Framer Motion's drag with proper constraints
interface DraggableNodeProps {
  skill: Skill;
  index: number;
  isHovered: boolean;
  isDimmed: boolean;
  color: string;
  containerRef: React.RefObject<HTMLDivElement>;
  onHover: (id: string | null) => void;
  onClick: () => void;
  onUpdatePosition: (id: string, x: number, y: number) => void;
}

const DraggableNode = ({
  skill,
  index,
  isHovered,
  isDimmed,
  color,
  containerRef,
  onHover,
  onClick,
  onUpdatePosition,
}: DraggableNodeProps) => {
  const size = 60 + (skill.level * 5);
  const nodeRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  return (
    <motion.div
      ref={nodeRef}
      className={`${styles.node} ${isHovered ? styles.nodeHovered : ''} ${isDimmed ? styles.nodeDimmed : ''}`}
      style={{
        left: `${skill.x}%`,
        top: `${skill.y}%`,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
      }}
      initial={{ scale: 0, opacity: 0 }}
      animate={{ 
        scale: isHovered ? 1.3 : 1, 
        opacity: isDimmed ? 0.2 : 1,
        zIndex: isHovered ? 100 : 10,
      }}
      transition={{ 
        type: "spring",
        stiffness: 300,
        damping: 20,
        delay: index * 0.03
      }}
      drag
      dragConstraints={containerRef}
      dragElastic={0}
      dragMomentum={false}
      whileDrag={{ 
        scale: 1.4, 
        cursor: 'grabbing',
        boxShadow: `0 0 60px ${color}60`,
        zIndex: 1000
      }}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => {
        setIsDragging(false);
        
        // Calculate final percentage position
        if (containerRef.current && nodeRef.current) {
          const containerRect = containerRef.current.getBoundingClientRect();
          const nodeRect = nodeRef.current.getBoundingClientRect();
          
          // Get center of node relative to container
          const centerX = nodeRect.left - containerRect.left + nodeRect.width / 2;
          const centerY = nodeRect.top - containerRect.top + nodeRect.height / 2;
          
          // Convert to percentage
          const xPercent = (centerX / containerRect.width) * 100;
          const yPercent = (centerY / containerRect.height) * 100;
          
          // Clamp values
          const clampedX = Math.max(5, Math.min(95, xPercent));
          const clampedY = Math.max(5, Math.min(95, yPercent));
          
          onUpdatePosition(skill.id, clampedX, clampedY);
        }
      }}
      onMouseEnter={() => onHover(skill.id)}
      onMouseLeave={() => onHover(null)}
      onClick={() => {
        if (!isDragging) {
          onClick();
        }
      }}
    >
      {/* Orbital ring */}
      <motion.div 
        className={styles.orbitalRing}
        animate={{ rotate: 360 }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
        style={{
          borderColor: `${color}30`,
        }}
      />
      
      {/* Glow layers */}
      <motion.div 
        className={styles.nodeGlow}
        animate={{
          scale: isHovered ? [1, 1.3, 1] : [1, 1.1, 1],
          opacity: isHovered ? [0.8, 1, 0.8] : [0.4, 0.6, 0.4],
        }}
        transition={{
          duration: 2,
          repeat: Infinity,
          ease: "easeInOut"
        }}
        style={{ 
          background: `radial-gradient(circle, ${color}60 0%, ${color}20 40%, transparent 70%)`,
        }}
      />
      
      <motion.div 
        className={styles.nodeGlowSecondary}
        animate={{
          scale: [1.2, 1.5, 1.2],
          opacity: [0.2, 0.4, 0.2],
        }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
          delay: 0.5
        }}
        style={{ 
          background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`,
        }}
      />
      
      {/* Main Node */}
      <motion.div 
        className={styles.nodeInner}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
        style={{ 
          background: `linear-gradient(135deg, ${color}40 0%, ${color}15 100%)`,
          borderColor: isHovered ? color : `${color}50`,
          boxShadow: isHovered 
            ? `0 0 40px ${color}60, inset 0 1px 0 rgba(255,255,255,0.2)`
            : `0 0 ${15 + skill.level * 2}px ${color}30, inset 0 1px 0 rgba(255,255,255,0.1)`
        }}
      >
        <motion.span 
          className={styles.nodeIcon}
          animate={isHovered ? { y: [0, -3, 0] } : {}}
          transition={{ duration: 0.5, repeat: isHovered ? Infinity : 0 }}
        >
          {skill.icon}
        </motion.span>
        <motion.span 
          className={styles.nodeName}
          style={{
            color: isHovered ? '#fff' : 'rgba(255,255,255,0.9)',
            textShadow: isHovered ? `0 0 10px ${color}` : 'none'
          }}
        >
          {skill.name}
        </motion.span>
      </motion.div>
      
      {/* Proficiency Ring */}
      <svg className={styles.progressRing} viewBox="0 0 100 100">
        <defs>
          <filter id={`glow-${skill.id}`}>
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        <circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke="rgba(255, 255, 255, 0.1)"
          strokeWidth="2"
        />
        <motion.circle
          cx="50"
          cy="50"
          r="45"
          fill="none"
          stroke={color}
          strokeWidth="3"
          strokeLinecap="round"
          strokeDasharray="283"
          filter={`url(#glow-${skill.id})`}
          initial={{ strokeDashoffset: 283 }}
          animate={{ 
            strokeDashoffset: 283 - (283 * skill.level) / 10,
            strokeWidth: isHovered ? 4 : 3
          }}
          transition={{ 
            strokeDashoffset: { duration: 1.5, delay: index * 0.03 },
            strokeWidth: { type: "spring", stiffness: 300 }
          }}
          style={{ 
            filter: `drop-shadow(0 0 6px ${color})`,
            transform: 'rotate(-90deg)',
            transformOrigin: '50% 50%'
          }}
        />
      </svg>
    </motion.div>
  );
};
