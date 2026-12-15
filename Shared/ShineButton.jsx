import { Link } from 'react-router';
import { motion, useMotionTemplate, useMotionValue, useReducedMotion } from 'motion/react';

const MotionLink = motion.create(Link);

export default function ShineButton({ to, className = '', children, ...props }) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const glare = useMotionTemplate`radial-gradient(80px circle at ${x}px ${y}px, var(--shine), transparent)`;
  const Button = to ? MotionLink : motion.button;
  const still = reduceMotion || props.disabled;

  function handlePointerMove(event) {
    const box = event.currentTarget.getBoundingClientRect();
    x.set(event.clientX - box.left);
    y.set(event.clientY - box.top);
  }

  return (
    <Button
      to={to}
      className={`button shine-button ${className}`}
      onPointerMove={handlePointerMove}
      initial="rest"
      animate="rest"
      whileHover={still ? undefined : 'hover'}
      whileTap={still ? undefined : { scale: 0.96 }}
      variants={{ rest: { y: 0 }, hover: { y: -2 } }}
      {...props}
    >
      <motion.span
        className="shine-glare"
        style={{ background: glare }}
        variants={{ rest: { opacity: 0 }, hover: { opacity: 1 } }}
      />
      {children}
    </Button>
  );
}
