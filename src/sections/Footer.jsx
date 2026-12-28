import { profile } from '../constants/index.js';
import Roofs from '../scenes/Roofs.jsx';
import { useWeather } from '../scenes/weather.js';
import StillButton from '../scenes/StillButton.jsx';
import SoundButton from '../sound/SoundButton.jsx';
import { StampButton } from '../stamps/StampCard.jsx';

const links = [
  ['GitHub', profile.socials.github],
  ['LinkedIn', profile.socials.linkedin],
  ['Instagram', profile.socials.instagram],
  ['Résumé', profile.resume],
];

const Footer = () => {
  const { known } = useWeather();
  return (
    <footer>
      <Roofs />
      <div className="pfoot">
        <p>
          {profile.fullName}, {profile.location}
          {known && (
            <>
              . Live weather by{' '}
              <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">
                Open-Meteo
              </a>
            </>
          )}
        </p>
        <p className="pfoot-l">
          {links.map(([name, href]) => (
            <a key={name} href={href} target="_blank" rel="noopener noreferrer">
              {name}
            </a>
          ))}
          <a href={`mailto:${profile.email}`}>Email</a>
          <StampButton />
          <SoundButton />
          <StillButton />
        </p>
      </div>
    </footer>
  );
};

export default Footer;
