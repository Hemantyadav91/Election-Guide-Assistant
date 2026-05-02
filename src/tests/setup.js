import '@testing-library/jest-dom';
import { vi } from 'vitest';

// Mock Firebase
vi.mock('../firebase', () => ({
  auth: {
    currentUser: { uid: 'test-uid' },
    onAuthStateChanged: vi.fn(),
  },
  db: {},
  loginAnonymously: vi.fn(() => Promise.resolve({ uid: 'test-uid' })),
  trackEvent: vi.fn(),
}));

vi.mock('../services/firebaseService', () => ({
  saveProgress: vi.fn(() => Promise.resolve()),
  logActivity: vi.fn(() => Promise.resolve()),
  loadProgress: vi.fn(() => Promise.resolve({
    activeTopic: 'register',
    currentStepIndex: 0,
    completedItems: {}
  })),
}));
