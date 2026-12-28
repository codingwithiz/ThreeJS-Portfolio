import { Volume2, VolumeX } from 'lucide-react';

import { toggleSound, useSound } from './sound.js';

/* `ask` is something worth hearing right now. On a phone, where the button is only an icon, it stands under it for a moment. */
const SoundButton = ({ className = '', ask = null }) => {
  const on = useSound();
  const Icon = on ? Volume2 : VolumeX;
  return (
    <button type="button" className={`still snd ${className}`} onClick={toggleSound}>
      <Icon width="15" height="15" aria-hidden="true" /> <span>{on ? 'Turn off sound' : (ask ?? 'Turn on sound')}</span>
      {ask && !on && (
        <em key={ask} className="snd-ask" aria-hidden="true">
          {ask}
        </em>
      )}
    </button>
  );
};

export default SoundButton;
