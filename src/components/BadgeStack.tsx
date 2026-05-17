import type { Badge } from '../types';

interface BadgeStackProps {
  badges: Badge[];
  className?: string;
  limit?: number;
}

export function BadgeStack({ badges, className = '', limit }: BadgeStackProps) {
  const activeBadges = badges.filter((badge) => badge.isActive);
  const visibleBadges = typeof limit === 'number' ? activeBadges.slice(0, limit) : activeBadges;

  if (visibleBadges.length === 0) return null;

  return (
    <div className={`badge-stack ${className}`.trim()} aria-label="Метки товара">
      {visibleBadges.map((badge) => (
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
