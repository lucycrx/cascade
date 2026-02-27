import { Stack } from '../design-system';
import { SectionHeader } from '../design-system';
import { ProgramHealthBanner } from '../components/ProgramHealthBanner';
import { ActionItemsWidget } from '../components/ActionItemsWidget';
import { WorkstreamOverviewWidget } from '../components/WorkstreamOverviewWidget';
import { GoalsWidget } from '../components/GoalsWidget';
import { MilestonesWidget } from '../components/MilestonesWidget';
import { RecentActivityWidget } from '../components/RecentActivityWidget';
import { DataSourceHealthWidget } from '../components/DataSourceHealthWidget';
import { useCurrentUser } from '../hooks/useCurrentUser';
import { programConfig } from '../data/mockData';

export function HomePage() {
  const { currentUser } = useCurrentUser();
  const isProgramLead = currentUser.role === 'program-lead';

  return (
    <Stack gap="lg" style={{ height: '100%' }}>
      <div>
        <SectionHeader title="Program Overview" />
        <p
          style={{
            fontSize: 'var(--font-size-sm)',
            color: 'var(--color-text-secondary)',
            margin: 0,
            marginTop: 'var(--space-sm)',
            lineHeight: 1.5,
          }}
        >
          {programConfig.description}
        </p>
      </div>
      <ProgramHealthBanner />
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(2, 1fr)',
          gap: 'var(--space-lg)',
          flex: 1,
          minHeight: 0,
        }}
      >
        <ActionItemsWidget />
        <WorkstreamOverviewWidget />
        <GoalsWidget />
        <MilestonesWidget />
        <RecentActivityWidget />
        {isProgramLead && <DataSourceHealthWidget />}
      </div>
    </Stack>
  );
}
