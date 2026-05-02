import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { describe, it, expect, vi } from 'vitest';
import Dashboard from '../pages/Dashboard';
import { MemoryRouter } from 'react-router-dom';
import * as firebaseService from '../services/firebaseService';

describe('Dashboard Interactive Tests', () => {
  it('navigates through steps when Next button is clicked', async () => {
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    // Wait for initial load
    await waitFor(() => {
      expect(screen.getByText(/Indian Election Guide/i)).toBeInTheDocument();
    });

    const nextBtn = screen.getByRole('button', { name: /Next Step/i });
    fireEvent.click(nextBtn);

    // Should wait for the timeout in handleNext (400ms)
    await waitFor(() => {
      expect(screen.getByText(/Step 2 of/i)).toBeInTheDocument();
    }, { timeout: 2000 });
  });

  it('calls saveProgress when a checklist item is toggled', async () => {
    const saveSpy = vi.spyOn(firebaseService, 'saveProgress');
    
    render(
      <MemoryRouter>
        <Dashboard />
      </MemoryRouter>
    );

    await waitFor(() => {
      expect(screen.getByText(/Action Items/i)).toBeInTheDocument();
    });

    const checkboxes = screen.getAllByRole('checkbox');
    fireEvent.click(checkboxes[0]);

    await waitFor(() => {
      expect(saveSpy).toHaveBeenCalled();
    });
  });
});
