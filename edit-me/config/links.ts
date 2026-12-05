import { faGithub, faLinkedin, faOrcid, faTwitter } from '@fortawesome/free-brands-svg-icons';
import { faCode, faGlobe } from '@fortawesome/free-solid-svg-icons';
import { CMSLink } from 'edit-me/types/CMSLink';

export const links: CMSLink[] = [
  { href: 'https://danehkar.net/', icon: faGlobe, title: 'Academic Website' },
  { href: 'https://danehkar.github.io/', icon: faCode, title: 'Scientific Software Portfolio' },
  { href: 'https://github.com/danehkar', icon: faGithub, title: 'GitHub' },
  { href: 'https://orcid.org/0000-0003-4552-5997', icon: faOrcid, title: 'ORCID' },
  { href: 'https://www.linkedin.com/in/danehkar', icon: faLinkedin, title: 'LinkedIn' },
  { href: 'https://twitter.com/danehkar', icon: faTwitter, title: 'Twitter' },
];
