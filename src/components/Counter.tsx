import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useCounter } from "../hooks/useCounter";
import { toaster } from "./AppToaster";
import styles from "./Counter.module.css";

export function Counter() {
  const { count, increment } = useCounter();
  const [isAnimating, setIsAnimating] = useState(false);
  const countRef = useRef(count);
  countRef.current = count;

  const handleIncrement = useCallback(() => {
    increment();

    // Trigger button ripple
    setIsAnimating(true);
    setTimeout(() => setIsAnimating(false), 300);

    // Show toast — count will be current + 1
    toaster.create({
      title: "Incremented",
      description: `Counter is now ${countRef.current + 1}`,
      duration: 3000,
    });
  }, [increment]);

  return (
    <div className={styles.wrapper}>
      <div className={styles.card}>
        <div className={styles.cardGlow} />
        <div className={styles.content}>
          <p className={styles.label}>Current count</p>

          <div
            className={styles.countWrapper}
            aria-live="polite"
            aria-atomic="true"
            aria-label={`Counter value: ${count}`}
          >
            <AnimatePresence mode="popLayout">
              <motion.span
                key={count}
                className={styles.countValue}
                initial={{ opacity: 0, y: -20, scale: 0.8 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: 20, scale: 0.8 }}
                transition={{ type: "spring", stiffness: 400, damping: 25 }}
              >
                {count}
              </motion.span>
            </AnimatePresence>
          </div>

          <motion.button
            className={`${styles.incrementBtn} ${isAnimating ? styles.pulse : ""}`}
            onClick={handleIncrement}
            whileTap={{ scale: 0.92 }}
            whileHover={{ scale: 1.05 }}
            transition={{ type: "spring", stiffness: 500, damping: 30 }}
            aria-label={`Increment counter, current value is ${count}`}
          >
            <span className={styles.btnLabel}>+1</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
