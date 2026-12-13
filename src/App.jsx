import React from 'react';
import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom';
import ClubFinderModal from './components/ClubFinderModal';
import Navbar from './components/Navbar';
import TicketModal from './components/TicketModal';
import Toast from './components/Toast';
import { AppProvider } from './context/AppContext';
import AdminPage from './pages/AdminPage';
import ClubDetailPage from './pages/ClubDetailPage';
import ClubsPage from './pages/ClubsPage';
import DashboardPage from './pages/DashboardPage';
import EventsPage from './pages/EventsPage';
import HomePage from './pages/HomePage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';

export default function App() {
  return (
    <BrowserRouter>
      <AppProvider>
        <Navbar />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/index.html" element={<HomePage />} />
          <Route path="/clubs" element={<ClubsPage />} />
          <Route path="/clubs.html" element={<ClubsPage />} />
          <Route path="/events" element={<EventsPage />} />
          <Route path="/events.html" element={<EventsPage />} />
          <Route path="/club" element={<ClubDetailPage />} />
          <Route path="/club.html" element={<ClubDetailPage />} />
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/dashboard.html" element={<DashboardPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="/admin.html" element={<AdminPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/login.html" element={<LoginPage />} />
          <Route path="/register" element={<RegisterPage />} />
          <Route path="/register.html" element={<RegisterPage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ClubFinderModal />
        <TicketModal />
        <Toast />
      </AppProvider>
    </BrowserRouter>
  );
}
