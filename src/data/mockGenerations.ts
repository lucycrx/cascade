/**
 * Simulated AI-generated update content per workstream.
 * These mimic what an AI would synthesize from connected data sources.
 */
export const mockGenerations: Record<string, string> = {
  'ws-platform': `API v3 migration progressed to 85% completion this week, with the payments and notifications endpoints now fully migrated. Performance benchmarks continue to show 2x improvements in response times across all migrated endpoints. The new GraphQL layer handled 1.2M queries in staging with zero errors. One remaining concern is the legacy webhook system, which needs adapter updates before the final 15% can be cut over.`,

  'ws-mobile': `React Native navigation refactor is underway to address the 300ms delay on older devices. The team evaluated three alternative navigation libraries and selected React Navigation v7 for its native-stack performance gains. iOS crash rate held steady at 0.8% while Android CI/CD pipeline times were further reduced by 15%. Beta build distribution to internal testers is on track for next week.`,

  'ws-data': `Streaming pipeline load testing completed successfully, processing 12M events/day at peak with 99.95% reliability — exceeding the 99.9% target. Schema registry v2 rollout resolved the backward compatibility issues that were causing 15% data loss. The team began evaluating Apache Kafka Streams for the real-time analytics layer. Documentation coverage for the new pipeline APIs reached 80%.`,

  'ws-design': `Component consolidation effort reduced the duplicate count from 47 to 38 components this week. The Figma-to-code pipeline prototype is generating 85% accurate React components and the team is working on improving spacing and typography fidelity. The design token format evaluation is narrowing toward Style Dictionary based on cross-platform support requirements. Implementation remains blocked on the Platform theming API endpoint, expected by end of week.`,
};
