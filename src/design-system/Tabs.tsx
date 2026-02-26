import { ReactNode, useState } from 'react';
import { tokens } from './tokens';

interface Tab {
  id: string;
  label: string;
  content: ReactNode;
}

interface TabsProps {
  tabs: Tab[];
  defaultTab?: string;
  vertical?: boolean;
}

export function Tabs({ tabs, defaultTab, vertical }: TabsProps) {
  const [activeId, setActiveId] = useState(defaultTab || tabs[0]?.id);
  const activeTab = tabs.find((t) => t.id === activeId);

  return (
    <div
      style={{
        display: 'flex',
        flexDirection: vertical ? 'row' : 'column',
        gap: vertical ? tokens.space.xl : 0,
      }}
    >
      <div
        role="tablist"
        style={{
          display: 'flex',
          flexDirection: vertical ? 'column' : 'row',
          gap: tokens.space.xxs,
          borderBottom: vertical ? undefined : `1px solid ${tokens.color.borderSubtle}`,
          borderRight: vertical ? `1px solid ${tokens.color.borderSubtle}` : undefined,
          paddingRight: vertical ? tokens.space.xl : undefined,
          minWidth: vertical ? 180 : undefined,
        }}
      >
        {tabs.map((tab) => (
          <button
            key={tab.id}
            role="tab"
            aria-selected={tab.id === activeId}
            onClick={() => setActiveId(tab.id)}
            style={{
              padding: `${tokens.space.sm} ${tokens.space.lg}`,
              background: tab.id === activeId ? tokens.color.bgSelected : 'transparent',
              border: 'none',
              borderRadius: vertical ? tokens.radius.md : undefined,
              borderBottom: !vertical && tab.id === activeId
                ? `2px solid ${tokens.color.interactivePrimary}`
                : !vertical ? '2px solid transparent' : undefined,
              color: tab.id === activeId ? tokens.color.interactivePrimary : tokens.color.textSecondary,
              fontWeight: tab.id === activeId ? tokens.fontWeight.semibold : tokens.fontWeight.normal,
              fontSize: tokens.fontSize.sm,
              cursor: 'pointer',
              textAlign: 'left',
              transition: `all ${tokens.transition.fast}`,
              whiteSpace: 'nowrap',
            }}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div role="tabpanel" style={{ flex: 1, paddingTop: vertical ? 0 : tokens.space.lg }}>
        {activeTab?.content}
      </div>
    </div>
  );
}
