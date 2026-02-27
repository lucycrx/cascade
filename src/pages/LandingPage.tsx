import { useNavigate } from 'react-router-dom';
import { Card, Stack, Button, Badge } from '../design-system';
import heroImage from '../../xds/meta_business_illustrations_BizAI-Onboarding-LandingPage-Desktop-b4b/BizAI-Onboarding-LandingPage-Desktop-b4b_light-2x.png';

export function LandingPage() {
  const navigate = useNavigate();

  return (
    <div style={{ maxWidth: 880, margin: '0 auto', paddingBottom: 80 }}>
      {/* Hero */}
      <section
        style={{
          paddingTop: 48,
          paddingBottom: 64,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            marginBottom: 14,
          }}
        >
          <img
            src={heroImage}
            alt=""
            style={{
              width: 56,
              height: 56,
              objectFit: 'contain',
              flexShrink: 0,
            }}
          />
          <h1
            style={{
              fontSize: '2.5rem',
              fontWeight: 600,
              letterSpacing: '-0.03em',
              color: 'var(--color-text-primary)',
              margin: 0,
              lineHeight: 1.1,
            }}
          >
            Cascade
          </h1>
        </div>
        <p
          style={{
            fontSize: '1.15rem',
            color: 'var(--color-text-secondary)',
            marginTop: 0,
            marginBottom: 0,
            fontWeight: 400,
            lineHeight: 1.5,
          }}
        >
          Automated program updates from the tools your team already uses.
        </p>
        <div
          style={{
            marginTop: 24,
            display: 'flex',
            alignItems: 'center',
            gap: 12,
            fontSize: '0.8125rem',
            color: 'var(--color-text-tertiary)',
            fontWeight: 500,
            letterSpacing: '0.01em',
          }}
        >
          <span>Aggregate</span>
          <svg width="16" height="8" viewBox="0 0 16 8" fill="none" style={{ opacity: 0.3 }}>
            <path d="M0 4h12m0 0L9 1m3 3L9 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Generate</span>
          <svg width="16" height="8" viewBox="0 0 16 8" fill="none" style={{ opacity: 0.3 }}>
            <path d="M0 4h12m0 0L9 1m3 3L9 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Track</span>
          <svg width="16" height="8" viewBox="0 0 16 8" fill="none" style={{ opacity: 0.3 }}>
            <path d="M0 4h12m0 0L9 1m3 3L9 7" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <span>Share</span>
        </div>
      </section>

      {/* Your Programs */}
      <section>
        <h2
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--color-text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            margin: 0,
            marginBottom: 14,
          }}
        >
          Your programs
        </h2>
        <Stack gap="md">
          <Card
            padding="lg"
            hoverable
            onClick={() => navigate('/program/atlas')}
            style={{
              cursor: 'pointer',
              transition: 'box-shadow 200ms ease, border-color 200ms ease',
            }}
          >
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
                    gap: 10,
                    marginBottom: 6,
                  }}
                >
                  <h3
                    style={{
                      fontSize: 17,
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
                <div
                  style={{
                    fontSize: 13,
                    color: 'var(--color-text-secondary)',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                  }}
                >
                  <span>5 workstreams</span>
                  <span
                    style={{
                      width: 3,
                      height: 3,
                      borderRadius: '50%',
                      background: 'var(--color-text-tertiary)',
                      opacity: 0.5,
                      flexShrink: 0,
                    }}
                  />
                  <span>Next milestone: Beta Launch</span>
                </div>
              </div>
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                style={{ flexShrink: 0, opacity: 0.35 }}
              >
                <path
                  d="M7.5 4.5l5.5 5.5-5.5 5.5"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </Card>

          <div
            style={{
              border: '1.5px dashed var(--color-border-default)',
              borderRadius: 16,
              padding: 'var(--space-xl)',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div>
              <h3
                style={{
                  fontSize: 17,
                  fontWeight: 600,
                  color: 'var(--color-text-tertiary)',
                  margin: 0,
                  marginBottom: 4,
                }}
              >
                Create a new program
              </h3>
              <p
                style={{
                  fontSize: 13,
                  color: 'var(--color-text-tertiary)',
                  margin: 0,
                }}
              >
                Start generating automated updates for your team.
              </p>
            </div>
            <Button variant="secondary" disabled>
              Coming Soon
            </Button>
          </div>
        </Stack>
      </section>

      {/* How It Works */}
      <section style={{ marginTop: 64 }}>
        <h2
          style={{
            fontSize: 12,
            fontWeight: 600,
            color: 'var(--color-text-tertiary)',
            textTransform: 'uppercase',
            letterSpacing: '0.08em',
            margin: 0,
            marginBottom: 24,
          }}
        >
          How it works
        </h2>
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(3, 1fr)',
            gap: 32,
          }}
        >
          {[
            {
              step: '01',
              title: 'Create a program',
              description:
                'Name your program, set privacy, and invite your team.',
            },
            {
              step: '02',
              title: 'Configure workstreams',
              description:
                'Define workstreams, assign leads, and connect your data sources.',
            },
            {
              step: '03',
              title: 'Generate & distribute',
              description:
                'Cascade drafts updates from your sources. Review, edit, and publish.',
            },
          ].map((item) => (
            <div key={item.step}>
              <span
                style={{
                  fontSize: 28,
                  fontWeight: 600,
                  color: 'var(--color-interactive-primary)',
                  letterSpacing: '-0.02em',
                  lineHeight: 1,
                  display: 'block',
                  marginBottom: 12,
                }}
              >
                {item.step}
              </span>
              <h4
                style={{
                  fontSize: 15,
                  fontWeight: 600,
                  color: 'var(--color-text-primary)',
                  margin: 0,
                  marginBottom: 6,
                }}
              >
                {item.title}
              </h4>
              <p
                style={{
                  fontSize: 13,
                  color: 'var(--color-text-secondary)',
                  margin: 0,
                  lineHeight: 1.5,
                }}
              >
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
