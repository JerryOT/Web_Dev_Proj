import { useState } from 'react';
import { useAnimate, useReducedMotion } from 'motion/react';

const effect_in = { scale: [1, 0.55, 1.3, 1], rotate: [0, -14, 8, 0] };
const effect_out = { scale: [1, 0.75, 1] };

export default function useFavoriteEffect() {
  const [scope, animate] = useAnimate();
  const [burstKey, setBurstKey] = useState(0);
  const reduceMotion = useReducedMotion();

  function play(becomingFavorite) {
    if (reduceMotion || !scope.current) return;

    animate('.favorite-icon', becomingFavorite ? effect_in : effect_out, {
      duration: becomingFavorite ? 0.5 : 0.25,
      ease: 'easeOut'
    });
    if (becomingFavorite) setBurstKey((key) => key + 1);
  }

  return { scope, play, burstKey, reduceMotion };
}
