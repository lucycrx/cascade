import { useNavigate } from 'react-router-dom';
import { Card, Stack, Button, Badge, SectionHeader } from '../design-system';
import { Database, Sparkles, ShieldCheck, Share2, Users, Calendar } from 'lucide-react';

const valueProps = [
  {
    icon: Database,
    title: 'Aggregate data sources',
    description: 'Connect dashboards, docs, and chat',
  },
  {
    icon: Sparkles,
    title: 'Generate updates',
    description: 'AI-powered weekly summaries per workstream',
  },
  {
    icon: ShieldCheck,
    title: 'Track decisions & risks',
    description: 'Structured decision log with timeline',
  },
  {
    icon: Share2,
    title: 'Share with stakeholders',
    description: 'One-click distribution to channels',
  },
];

const steps = [
  {
    number: 1,
    title: 'Create a program',
    description:
      'Name your program and set the privacy level. Invite your team.',
  },
  {
    number: 2,
    title: 'Configure workstreams',
    description:
      'Define workstreams, assign leads, and connect data sources like dashboards, docs, and chat channels.',
  },
  {
    number: 3,
    title: 'Generate & distribute',
    description:
      'Cascade pulls from your sources and drafts updates. Review, edit, and publish to your stakeholders.',
  },
];

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: '100vh',
        background: 'var(--color-bg-secondary)',
        padding: 'var(--space-2xl) var(--space-lg)',
      }}
    >
      <div style={{ maxWidth: 800, margin: '0 auto' }}>
        {/* Hero Section */}
        <Card padding="lg">
          <Stack gap="lg" align="center" style={{ textAlign: 'center' }}>
            <h1
              style={{
                fontSize: '2rem',
                fontWeight: 700,
                color: 'var(--color-interactive-primary)',
                margin: 0,
              }}
            >
              Cascade
            </h1>
            <p
              style={{
                fontSize: 'var(--font-size-lg)',
                color: 'var(--color-text-secondary)',
                margin: 0,
                maxWidth: 560,
              }}
            >
              Automated program updates from the tools your team already uses.
            </p>
            <div
              style={{
                display: 'grid',
                gridTemplateColumns: 'repeat(4, 1fr)',
                gap: 'var(--space-md)',
                width: '100%',
                marginTop: 'var(--space-md)',
              }}
            >
              {valueProps.map((vp) => {
                const Icon = vp.icon;
                return (
                  <div
                    key={vp.title}
                    style={{
                      padding: 'var(--space-md)',
                      borderRadius: 'var(--radius-md)',
                      background: 'var(--color-bg-secondary)',
                      textAlign: 'center',
                    }}
                  >
                    <Icon
                      size={20}
                      style={{
                        color: 'var(--color-interactive-primary)',
                        marginBottom: 'var(--space-sm)',
                      }}
                    />
                    <div
                      style={{
                        fontSize: 'var(--font-size-sm)',
                        fontWeight: 600,
                        color: 'var(--color-text-primary)',
                        marginBottom: 'var(--space-xs)',
                      }}
                    >
                      {vp.title}
                    </div>
                    <div
                      style={{
                        fontSize: 'var(--font-size-xs)',
                        color: 'var(--color-text-tertiary)',
                      }}
                    >
                      {vp.description}
                    </div>
                  </div>
                );
              })}
            </div>
          </Stack>
        </Card>

        {/* Your Programs Section */}
        <div style={{ marginTop: 'var(--space-2xl)' }}>
          <SectionHeader title="Your Programs" />
          <Stack gap="md" style={{ marginTop: 'var(--space-md)' }}>
            <Card padding="lg">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      gap: 'var(--space-sm)',
                      marginBottom: 'var(--space-xs)',
                    }}
                  >
                    <h3
                      style={{
                        fontSize: 'var(--font-size-lg)',
                        fontWeight: 600,
                        color: 'var(--color-text-primary)',
                        margin: 0,
                      }}
                    >
                      Project Atlas
                    </h3>
                    <Badge variant="default" size="sm">
                      Internal
                    </Badge>
                  </div>
                  <Stack
                    direction="row"
                    gap="lg"
                    style={{
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--color-text-secondary)',
                    }}
                  >
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-xs)',
                      }}
                    >
                      <Users size={14} /> 5 workstreams
                    </span>
                    <span
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        gap: 'var(--space-xs)',
                      }}
                    >
                      <Calendar size={14} /> Next milestone: Beta Launch
                    </span>
                  </Stack>
                </div>
                <Button onClick={() => navigate('/program/atlas')}>
                  Open Dashboard →
                </Button>
              </div>
            </Card>

            <Card padding="lg">
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                }}
              >
                <div>
                  <h3
                    style={{
                      fontSize: 'var(--font-size-lg)',
                      fontWeight: 600,
                      color: 'var(--color-text-tertiary)',
                      margin: 0,
                      marginBottom: 'var(--space-xs)',
                    }}
                  >
                    Set up a new program
                  </h3>
                  <p
                    style={{
                      fontSize: 'var(--font-size-sm)',
                      color: 'var(--color-text-tertiary)',
                      margin: 0,
                    }}
                  >
                    Create a program to start generating automated updates for
                    your team.
                  </p>
                </div>
                <Button variant="secondary" disabled>
                  Coming Soon
                </Button>
              </div>
            </Card>
          </Stack>
        </div>

        {/* How It Works Section */}
        <div style={{ marginTop: 'var(--space-2xl)' }}>
          <SectionHeader title="How It Works" />
          <Stack gap="md" style={{ marginTop: 'var(--space-md)' }}>
            {steps.map((step) => (
              <Card key={step.number} padding="lg">
                <div
                  style={{ display: 'flex', alignItems: 'flex-start', gap: 'var(--space-md)' }}
                >
                  <div
                    style={{
                      width: 32,
                      height: 32,
                      borderRadius: '50%',
                      background: 'var(--color-interactive-primary)',
                      color: '#fff',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontWeight: 700,
                      fontSize: 'var(--font-size-sm)',
                      flexShrink: 0,
                    }}
                  >
                    {step.number}
                  </div>
                  <div>
                    <h4
                      style={{
                        fontSize: 'var(--font-size-md)',
                        fontWeight: 600,
                        color: 'var(--color-text-primary)',
                        margin: 0,
                        marginBottom: 'var(--space-xs)',
                      }}
                    >
                      {step.title}
                    </h4>
                    <p
                      style={{
                        fontSize: 'var(--font-size-sm)',
                        color: 'var(--color-text-secondary)',
                        margin: 0,
                      }}
                    >
                      {step.description}
                    </p>
                  </div>
                </div>
              </Card>
            ))}
          </Stack>
        </div>
      </div>
    </div>
  );
}
