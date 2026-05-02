import { describe, it, expect, vi, beforeEach } from 'vitest';

// Unmock the service so we test the real logic
vi.unmock('../services/firebaseService');

import { logActivity, saveProgress } from '../services/firebaseService';
import * as firestore from 'firebase/firestore';

// Mock firestore specifically for this test
vi.mock('firebase/firestore', async () => {
  const actual = await vi.importActual('firebase/firestore');
  return {
    ...actual,
    collection: vi.fn(() => ({ id: 'mock-collection' })),
    addDoc: vi.fn(() => Promise.resolve({ id: 'mock-log-id' })),
    doc: vi.fn(() => ({ id: 'mock-doc' })),
    setDoc: vi.fn(() => Promise.resolve()),
    serverTimestamp: vi.fn(() => 'mock-timestamp'),
  };
});

describe('Firebase Service Layer', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('logActivity should call addDoc with correct parameters', async () => {
    const userId = 'test-user-123';
    const action = 'test_action';
    const metadata = { key: 'value' };

    await logActivity(userId, action, metadata);

    expect(firestore.addDoc).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        userId,
        action,
        metadata,
        timestamp: 'mock-timestamp'
      })
    );
  });

  it('saveProgress should include deep metadata fields', async () => {
    const userId = 'test-user-123';
    const data = {
      activeTopic: 'register',
      currentStepIndex: 0,
      completedItems: { 'item-1': true, 'item-2': true }
    };

    await saveProgress(userId, data);

    expect(firestore.setDoc).toHaveBeenCalledWith(
      expect.anything(),
      expect.objectContaining({
        activeTopic: 'register',
        currentStepIndex: 0,
        completedSteps: ['item-1', 'item-2'],
        lastVisitedStep: 'register-0',
        totalStepsCompleted: 2,
        lastActiveAt: 'mock-timestamp'
      }),
      { merge: true }
    );
  });
});
