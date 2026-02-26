import { ReactNode } from 'react';

interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  orientation?: 'horizontal' | 'vertical';
}

export function Tabs({ tabs, activeTab, onTabChange, orientation = 'horizontal' }: TabsProps) {
  const isVertical = orientation === 'vertical';

  return (
    <div style={{ display: 'flex', flexDirection: isVertical ? 'row' : 'column', gap: isVertical ? 'var(--space-xl)' : 0 }}>
      <div
        role="tablist"
        style={{
          display: 'flex',
          flexDirection: isVertical ? 'column' : 'row',
          gap: 'var(--space-xs)',
          borderBottom: isVertical ? undefined : '1px solid var(--color-border-subtle)',
          borderRight: isVertical ? '1px solid var(--color-border-subtle)' : undefined,
          paddingRight: isVertical ? 'var(--space-lg)' : undefined,
          minWidth: isVertical ? 180 : undefined,
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={activeTab === tab.id}
            onClick={() => onTabChange(tab.id)}
            style={{
              padding: 'var(--space-sm) var(--space-lg)',
              border: 'none',
              borderBottom: !isVertical ? `2px solid ${activeTab === tab.id ? 'var(--color-interactive-primary)' : 'transparent'}` : undefined,
              borderRadius: isVertical ? 'var(--radius-md)' : 0,
              background: activeTab === tab.id
                ? (isVertical ? 'var(--color-bg-selected)' : 'transparent')
                : 'transparent',
              color: activeTab === tab.id ? 'var(--color-interactive-primary)' : 'var(--color-text-secondary)',
              fontSize: 'var(--font-size-sm)',
              fontWeight: activeTab === tab.id ? ('var(--font-weight-semibold)' as 'normal') : ('var(--font-weight-medium)' as 'normal'),
              cursor: 'pointer',
              whiteSpace: 'nowrap',
              textAlign: isVertical ? 'left' : 'center',
              transition: 'color var(--transition-fast), background var(--transition-fast)',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" style={{ flex: 1, paddingTop: isVertical ? 0 : 'var(--space-lg)' }}>
        {tabs.find((t) => t.id === activeTab)?.content}
      </div>
    </div>
  );
}
