import { DataSourceType } from '../types';
import { BarChart3, FileText, MessageSquare } from 'lucide-react';
import { tokens } from '../design-system';

const iconMap: Record<DataSourceType, typeof BarChart3> = {
  dashboard: BarChart3,
  'meeting-notes': FileText,
  chat: MessageSquare,
};

interface DataSourceIconProps {
  type: DataSourceType;
  size?: number;
}

export function DataSourceIcon({ type, size = 18 }: DataSourceIconProps) {
  const Icon = iconMap[type];
  return <Icon size={size} style={{ color: tokens.color.textSecondary }} />;
}
