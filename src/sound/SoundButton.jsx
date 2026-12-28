import { Volume2, VolumeX } from 'lucide-react';

import { toggleSound, useSound } from './sound.js';

const SoundButton = ({ className = '' }) => {
  const on = useSound();
  const Icon = on ? Volume2 : VolumeX;
  return (
    <button type="button" className={`still snd ${className}`} onClick={toggleSound}>
      <Icon width="15" height="15" aria-hidden="true" /> <span>{on ? 'Turn off sound' : 'Turn on sound'}</span>
    </button>
  );
};

export default SoundButton;
