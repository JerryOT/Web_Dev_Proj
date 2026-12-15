import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Bookmark } from 'lucide-react';

const MotionBookmark = motion.create(Bookmark);

function Burst() {
  return (
    <>
      <motion.span
        className="favorite-burst-ring"
        initial={{ scale: 0.5, opacity: 1 }}
        animate={{ scale: 1.6, opacity: 0 }}
        transition={{ duration: 0.5 }}
      />
    </>
  );
}

export default function FavoriteButton({
  isFavorite,
  onToggle,
  label,
  className = 'favorite-button',
  iconSize = 18,
  children
}) {
  const reduceMotion = useReducedMotion();
  const [pops, setPops] = useState(0);
  const [bursts, setBursts] = useState(0);

  function handleClick() {
    setPops((n) => n + 1);
    if (!isFavorite) setBursts((n) => n + 1);
    onToggle();
  }

  return (
    <motion.button
      type="button"
      className={`${className}${isFavorite ? ' active' : ''}`}
      aria-label={label}
      aria-pressed={isFavorite}
      onClick={handleClick}
      whileTap={{ scale: 0.92 }}
    >
      <span className="favorite-icon">
        <MotionBookmark
          key={`pop-${pops}`}
          size={iconSize}
          fill={isFavorite ? 'currentColor' : 'none'}
          aria-hidden="true"
          initial={pops > 0 && !reduceMotion ? { scale: 0.4, rotate: -20 } : false}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: 'spring', stiffness: 400, damping: 12 }}
        />
        {bursts > 0 && !reduceMotion && <Burst key={`burst-${bursts}`} />}
      </span>
      {children}
    </motion.button>
  );
}
