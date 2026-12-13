import React from 'react';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { AppProvider } from '../context/AppContext';
import EventsPage from '../pages/EventsPage';

const events = [
  {
    id: 'e1',
    t: 'Hack Night',
    cat: 'Technical',
    date: '2099-01-10',
    time: '10:00 AM',
    v: 'Lab',
    club: 'chess',
    cap: 50,
    n: 5,
    d: 'Build things.',
  },
];

const renderPage = () =>
  render(
    <MemoryRouter>
      <AppProvider>
        <EventsPage />
      </AppProvider>
    </MemoryRouter>,
  );

beforeEach(() => localStorage.clear());

test('shows loading, then the events from the API', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => events });
  renderPage();
  expect(screen.getByText(/loading events/i)).toBeInTheDocument();
  expect(await screen.findByText('Hack Night')).toBeInTheDocument();
});

test('shows an error, and Retry loads the events again', async () => {
  global.fetch = jest.fn().mockRejectedValue(new Error('Network down'));
  renderPage();
  expect(await screen.findByText(/network down/i)).toBeInTheDocument();

  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => events });
  await userEvent.click(screen.getByRole('button', { name: /retry/i }));
  expect(await screen.findByText('Hack Night')).toBeInTheDocument();
});

test('shows the empty state when there are no events', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: true, json: async () => [] });
  renderPage();
  expect(await screen.findByText(/no events found/i)).toBeInTheDocument();
});
