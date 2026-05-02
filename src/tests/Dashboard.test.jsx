import { render, screen, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Dashboard from '../pages/Dashboard';
import { MemoryRouter } from 'react-router-dom';
import * as firebaseService from '../services/firebaseService';

describe('Dashboard Component', () => {
  it('renders loading state initially', () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );
    expect(screen.getByText(/Loading your progress/i)).toBeInTheDocument();
  });

  it('loads progress from cloud on mount', async () => {
    const mockCloudData = {
      activeTopic: 'voting',
      currentStepIndex: 1,
      completedItems: { 'voting-1': true }
    };

    vi.spyOn(firebaseService, 'loadProgress').mockResolvedValue(mockCloudData);

    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      // Should show the title for the 'voting' topic steps
      expect(screen.getByText(/Indian Election Guide/i)).toBeInTheDocument();
      expect(screen.getByText(/Step 2 of/i)).toBeInTheDocument();
    });
  });

  it('displays an error message when cloud sync fails', async () => {
    vi.spyOn(firebaseService, 'loadProgress').mockRejectedValue(new Error('Sync failed'));

    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Cloud sync unavailable/i)).toBeInTheDocument();
    });
  });
});
