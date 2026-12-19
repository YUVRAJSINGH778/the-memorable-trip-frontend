import React from 'react';
import { describe, expect, it, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import AdminDashboardPage from './AdminDashboardPage';
import AdminDestinationsPage from './AdminDestinationsPage';
import AdminEnquiriesPage from './AdminEnquiriesPage';
import adminService from '../services/adminService';

const show = (page) => render(<MemoryRouter>{page}</MemoryRouter>);

// Every request fails by default (see src/test/setup.js), like a backend that is down
describe('admin screens when the backend is down', () => {
  it('enquiries: shows an error and no customers', async () => {
    show(<AdminEnquiriesPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Enquiries could not be loaded');
    expect(screen.queryByText(/TMT-\d+/)).toBeNull();
  });

  it('dashboard: shows dashes, not zeros', async () => {
    show(<AdminDashboardPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent('could not be loaded');
    expect(screen.getAllByText('—').length).toBeGreaterThan(0);
  });

  it('content: does not show built-in content as if it were stored', async () => {
    show(<AdminDestinationsPage />);
    expect(await screen.findByRole('alert')).toHaveTextContent('Content could not be loaded');
    expect(screen.queryByText('Meghalaya')).toBeNull();
  });
});

it('a failed publish change is reported and not shown as done', async () => {
  vi.spyOn(adminService, 'getDestinations').mockResolvedValue([{ id: 1, name: 'Meghalaya', slug: 'meghalaya', published: true }]);
  vi.spyOn(adminService, 'getItineraries').mockResolvedValue([]);
  vi.spyOn(adminService, 'updateDestination').mockRejectedValue(new Error('Server error'));
  const alert = vi.spyOn(window, 'alert').mockImplementation(() => {});
  show(<AdminDestinationsPage />);

  await userEvent.click(await screen.findByRole('button', { name: 'Unpublish' }));

  expect(alert).toHaveBeenCalledWith('"Meghalaya" was not changed: Server error');
  expect(screen.getByRole('button', { name: 'Unpublish' })).toBeVisible();
});
