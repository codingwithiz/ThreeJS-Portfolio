import { profile } from '../constants/index.js';

const links = [
  ['GitHub', profile.socials.github],
  ['LinkedIn', profile.socials.linkedin],
  ['Instagram', profile.socials.instagram],
  ['Résumé', profile.resume],
];

const Footer = () => (
  <footer className="pfoot">
    <p>
      {profile.fullName}, {profile.location}
    </p>
    <p className="pfoot-l">
      {links.map(([name, href]) => (
        <a key={name} href={href} target="_blank" rel="noopener noreferrer">
          {name}
        </a>
      ))}
      <a href={`mailto:${profile.email}`}>Email</a>
    </p>
  </footer>
);

export default Footer;
