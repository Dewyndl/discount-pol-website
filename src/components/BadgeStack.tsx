import type { Badge } from '../types';

interface BadgeStackProps {
  badges: Badge[];
  className?: string;
}

export function BadgeStack({ badges, className = '' }: BadgeStackProps) {
  const activeBadges = badges.filter((badge) => badge.isActive);

  if (activeBadges.length === 0) return null;

  return (
    <div className={`badge-stack ${className}`.trim()} aria-label="Метки товара">
      {activeBadges.map((badge) => (
        <span
          className="badge-stack__item"
          key={badge.id}
          style={{ backgroundColor: badge.backgroundColor, color: badge.textColor }}
        >
          {badge.text}
        </span>
      ))}
    </div>
  );
}
