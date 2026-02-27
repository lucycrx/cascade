import { createContext, useContext, useState, useCallback, type ReactNode } from 'react';
import {
  updates as initialUpdates,
  timelineEvents as initialTimelineEvents,
  decisions as initialDecisions,
  deliverables as initialDeliverables,
} from '../data/mockData';
import type { Update, TimelineEvent, Decision, Deliverable } from '../types';

interface AppDataContextValue {
  updates: Update[];
  addUpdate: (update: Update) => void;
  updateUpdate: (id: string, changes: Partial<Update>) => void;
  timelineEvents: TimelineEvent[];
  addTimelineEvent: (event: TimelineEvent) => void;
  addEventComment: (eventId: string, content: string, author: string) => void;
  decisions: Decision[];
  addDecision: (decision: Decision) => void;
  addDecisionComment: (decisionId: string, content: string, author: string) => void;
  deliverables: Deliverable[];
  addDeliverable: (deliverable: Deliverable) => void;
  updateDeliverable: (id: string, updates: Partial<Deliverable>) => void;
  deleteDeliverable: (id: string) => void;
}

const AppDataContext = createContext<AppDataContextValue | null>(null);

export function AppDataProvider({ children }: { children: ReactNode }) {
  const [updates, setUpdates] = useState<Update[]>(initialUpdates);
  const [timelineEvents, setTimelineEvents] = useState<TimelineEvent[]>(initialTimelineEvents);
  const [decisions, setDecisions] = useState<Decision[]>(initialDecisions);
  const [deliverables, setDeliverables] = useState<Deliverable[]>(initialDeliverables);

  const addUpdate = useCallback((update: Update) => {
    setUpdates((prev) => [...prev, update]);
  }, []);

  const updateUpdate = useCallback((id: string, changes: Partial<Update>) => {
    setUpdates((prev) =>
      prev.map((u) => (u.id === id ? { ...u, ...changes } : u)),
    );
  }, []);

  const addTimelineEvent = useCallback((event: TimelineEvent) => {
    setTimelineEvents((prev) => [event, ...prev]);
  }, []);

  const addEventComment = useCallback((eventId: string, content: string, author: string) => {
    setTimelineEvents((prev) =>
      prev.map((event) => {
        if (event.id !== eventId) return event;
        return {
          ...event,
          comments: [
            ...event.comments,
            {
              id: `c-${Date.now()}`,
              author,
              content,
              timestamp: new Date().toISOString(),
            },
          ],
        };
      }),
    );
  }, []);

  const addDecision = useCallback((decision: Decision) => {
    setDecisions((prev) => [decision, ...prev]);
  }, []);

  const addDecisionComment = useCallback((decisionId: string, content: string, author: string) => {
    setDecisions((prev) =>
      prev.map((d) => {
        if (d.id !== decisionId) return d;
        return {
          ...d,
          comments: [
            ...d.comments,
            {
              id: `dc-${Date.now()}`,
              author,
              content,
              timestamp: new Date().toISOString(),
            },
          ],
        };
      }),
    );
  }, []);

  const addDeliverable = useCallback((deliverable: Deliverable) => {
    setDeliverables((prev) => [...prev, deliverable]);
  }, []);

  const updateDeliverable = useCallback((id: string, changes: Partial<Deliverable>) => {
    setDeliverables((prev) =>
      prev.map((d) => (d.id === id ? { ...d, ...changes } : d)),
    );
  }, []);

  const deleteDeliverable = useCallback((id: string) => {
    setDeliverables((prev) => prev.filter((d) => d.id !== id));
  }, []);

  return (
    <AppDataContext.Provider
      value={{
        updates,
        addUpdate,
        updateUpdate,
        timelineEvents,
        addTimelineEvent,
        addEventComment,
        decisions,
        addDecision,
        addDecisionComment,
        deliverables,
        addDeliverable,
        updateDeliverable,
        deleteDeliverable,
      }}
    >
      {children}
    </AppDataContext.Provider>
  );
}

export function useAppData(): AppDataContextValue {
  const ctx = useContext(AppDataContext);
  if (!ctx) {
    throw new Error('useAppData must be used within an AppDataProvider');
  }
  return ctx;
}
