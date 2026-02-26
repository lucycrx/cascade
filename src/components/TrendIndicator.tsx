import { Trend } from '../types';
import { TrendingUp, TrendingDown, Minus } from 'lucide-react';
import { tokens } from '../design-system';

const trendConfig: Record<Trend, { Icon: typeof TrendingUp; color: string; label: string }> = {
  up: { Icon: TrendingUp, color: tokens.color.statusSuccess, label: 'Trending up' },
  down: { Icon: TrendingDown, color: tokens.color.statusError, label: 'Trending down' },
  flat: { Icon: Minus, color: tokens.color.textTertiary, label: 'Flat' },
};

interface TrendIndicatorProps {
  trend: Trend;
  size?: number;
}

export function TrendIndicator({ trend, size = 14 }: TrendIndicatorProps) {
  const config = trendConfig[trend];
  const { Icon } = config;
  return <Icon size={size} style={{ color: config.color }} aria-label={config.label} />;
}
