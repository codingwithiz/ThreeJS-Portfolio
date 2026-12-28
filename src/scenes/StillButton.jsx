import { Pause, Play } from 'lucide-react';

import { toggleStill, useStill } from './still.js';

/* Stops and starts the loops in the drawings. */
const StillButton = ({ className = '' }) => {
  const still = useStill();
  const Icon = still ? Play : Pause;
  return (
    <button type="button" className={`still ${className}`} onClick={toggleStill}>
      <Icon width="14" height="14" aria-hidden="true" /> <span>{still ? 'Play motion' : 'Pause motion'}</span>
    </button>
  );
};

export default StillButton;
