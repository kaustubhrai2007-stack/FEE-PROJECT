import React, { Suspense } from 'react';
import { Outlet } from 'react-router-dom';
import ClubFinderModal from './ClubFinderModal';
import Navbar from './Navbar';
import TicketModal from './TicketModal';
import Toast from './Toast';

export default function Layout() {
  return (
    <>
      <Navbar />
      <Suspense
        fallback={
          <main id="app">
            <p className="empty" style={{ padding: '120px 0' }}>
              Loading…
            </p>
          </main>
        }
      >
        <Outlet />
      </Suspense>
      <ClubFinderModal />
      <TicketModal />
      <Toast />
    </>
  );
}
