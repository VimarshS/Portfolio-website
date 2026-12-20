import React from 'react';
import { Code2, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LeetCodeIcon } from './icons/LeetCodeIcon';

type SocialId = 'github' | 'linkedin' | 'leetcode' | 'repo';

interface SocialLink {
  id: SocialId;
  label: string;
  ariaLabel: string;
  href: string;
  Icon: React.ComponentType<{ className?: string }>;
}

// One list for every place that shows profile links, so they never get out of sync
export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: 'github',
    label: 'GitHub',
    ariaLabel: 'GitHub profile (opens in a new tab)',
    href: PERSONAL_INFO.github,
    Icon: Github,
  },
  {
    id: 'linkedin',
    label: 'LinkedIn',
    ariaLabel: 'LinkedIn profile (opens in a new tab)',
    href: PERSONAL_INFO.linkedin,
    Icon: Linkedin,
  },
  {
    id: 'leetcode',
    label: 'LeetCode',
    ariaLabel: 'LeetCode profile (opens in a new tab)',
    href: PERSONAL_INFO.leetcode,
    Icon: LeetCodeIcon,
  },
  {
    id: 'repo',
    label: 'Source code',
    ariaLabel: 'Source code of this portfolio on GitHub (opens in a new tab)',
    href: PERSONAL_INFO.portfolioRepo,
    Icon: Code2,
  },
];

interface SocialLinksProps {
  /** icons: square icon buttons. buttons: wide buttons with a label. links: small text links. */
  variant: 'icons' | 'buttons' | 'links';
  /** Which links to show. Leave empty to show all of them. */
  ids?: SocialId[];
}

const STYLES = {
  icons:
    'p-2.5 rounded-lg text-neutral-400 hover:text-white bg-neutral-900/60 border border-neutral-800 hover:bg-neutral-800 hover:border-neutral-700 hover:-translate-y-0.5 transition-all',
  buttons:
    'flex-1 min-w-[7rem] p-3 rounded-xl bg-neutral-900/40 border border-neutral-800/80 hover:border-neutral-700 hover:bg-neutral-900/70 flex items-center justify-center gap-2 text-xs font-medium text-neutral-300 hover:text-white transition-colors',
  links: 'inline-flex items-center gap-1.5 hover:text-white transition-colors',
} as const;

// Renders only the links. The place that uses it provides the row around them.
export const SocialLinks: React.FC<SocialLinksProps> = ({ variant, ids }) => {
  const links = SOCIAL_LINKS.filter((link) => !ids || ids.includes(link.id));

  return (
    <>
      {links.map(({ id, label, ariaLabel, href, Icon }) => (
        <a
          key={id}
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={ariaLabel}
          title={variant === 'icons' ? label : undefined}
          className={STYLES[variant]}
        >
          <Icon className={variant === 'links' ? 'w-3.5 h-3.5' : 'w-4 h-4'} />
          {variant !== 'icons' && <span>{label}</span>}
        </a>
      ))}
    </>
  );
};