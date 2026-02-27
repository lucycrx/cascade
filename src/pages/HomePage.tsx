import { Stack } from '../design-system';
import { ProgramHealthBanner } from '../components/ProgramHealthBanner';
import { ActionItemsWidget } from '../components/ActionItemsWidget';
import { WorkstreamOverviewWidget } from '../components/WorkstreamOverviewWidget';
import { GoalsWidget } from '../components/GoalsWidget';
import { MilestonesWidget } from '../components/MilestonesWidget';
import { RecentActivityWidget } from '../components/RecentActivityWidget';
import { DataSourceHealthWidget } from '../components/DataSourceHealthWidget';
import { useCurrentUser } from '../hooks/useCurrentUser';

export function HomePage() {
  const { currentUser } = useCurrentUser();
  const isProgramLead = currentUser.role === 'program-lead';

  return (
    <Stack gap="lg" style={{ height: '100%' }}>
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
