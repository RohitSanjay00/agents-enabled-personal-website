import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import styles from './AnimatedText.module.css';

interface AnimatedTextProps {
  lines: string[];
  className?: string;
  typingSpeed?: number;
  lineDelay?: number;
}

export const AnimatedText = ({ 
  lines, 
  className,
  typingSpeed = 80,
  lineDelay = 500
}: AnimatedTextProps) => {
  const [displayedLines, setDisplayedLines] = useState<string[]>(lines.map(() => ''));
  const [currentLine, setCurrentLine] = useState(0);
  const [currentChar, setCurrentChar] = useState(0);
  const [showCursor, setShowCursor] = useState(true);
  const [isComplete, setIsComplete] = useState(false);

  useEffect(() => {
    if (currentLine >= lines.length) {
      setIsComplete(true);
      return;
    }

    const currentLineText = lines[currentLine];
    
    if (currentChar < currentLineText.length) {
      const timeout = setTimeout(() => {
        setDisplayedLines(prev => {
          const newLines = [...prev];
          newLines[currentLine] = currentLineText.slice(0, currentChar + 1);
          return newLines;
        });
        setCurrentChar(currentChar + 1);
      }, typingSpeed);

      return () => clearTimeout(timeout);
    } else {
      const timeout = setTimeout(() => {
        setCurrentLine(currentLine + 1);
        setCurrentChar(0);
      }, lineDelay);

      return () => clearTimeout(timeout);
    }
  }, [currentLine, currentChar, lines, typingSpeed, lineDelay]);

  useEffect(() => {
    if (isComplete) {
      const interval = setInterval(() => {
        setShowCursor(prev => !prev);
      }, 530);
      return () => clearInterval(interval);
    }
  }, [isComplete]);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 530);
    return () => clearInterval(interval);
  }, []);

  return (
    <motion.div
      className={`${styles.container} ${className || ''}`}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.3 }}
    >
      {lines.map((_, index) => (
        <div key={index} className={styles.line}>
          <span className={styles.text}>
            {displayedLines[index]}
            {(index === currentLine || (index === lines.length - 1 && isComplete)) && (
              <motion.span 
                className={styles.cursor}
                animate={{ opacity: showCursor ? 1 : 0 }}
                transition={{ duration: 0.1 }}
              >
                |
              </motion.span>
            )}
          </span>
        </div>
      ))}
    </motion.div>
  );
};
