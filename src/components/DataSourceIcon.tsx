import { BarChart3, FileText, MessageSquare } from 'lucide-react';
import { DataSourceType } from '../types';

interface DataSourceIconProps {
  type: DataSourceType;
  size?: number;
}

const icons: Record<DataSourceType, typeof BarChart3> = {
  dashboard: BarChart3,
  'meeting-notes': FileText,
  chat: MessageSquare,
};

export function DataSourceIcon({ type, size = 16 }: DataSourceIconProps) {
  const Icon = icons[type];
  return <Icon size={size} style={{ color: 'var(--color-text-secondary)' }} />;
}
