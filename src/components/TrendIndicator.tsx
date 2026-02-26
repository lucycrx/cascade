import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { Trend } from '../types';

interface TrendIndicatorProps {
  trend: Trend;
  size?: number;
}

const config: Record<Trend, { icon: typeof TrendingUp; color: string; label: string }> = {
  up: { icon: TrendingUp, color: 'var(--color-status-success)', label: 'Trending up' },
  down: { icon: TrendingDown, color: 'var(--color-status-error)', label: 'Trending down' },
  flat: { icon: Minus, color: 'var(--color-text-tertiary)', label: 'Flat' },
};

export function TrendIndicator({ trend, size = 14 }: TrendIndicatorProps) {
  const { icon: Icon, color, label } = config[trend];
  return <Icon size={size} style={{ color }} aria-label={label} />;
}
