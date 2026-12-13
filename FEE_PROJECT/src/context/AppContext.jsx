import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { CLUBS } from '../data/campusData';
import { S } from '../utils/helpers';

const AppContext = createContext(null);

function initUsers() {
  const us = S.get('cc_users', []);
  [
    ['Demo Student', 'demo@chitkara.edu.in', 'demo123', 'student'],
    ['Campus Admin', 'admin@chitkara.edu.in', 'admin123', 'admin'],
    ['Club Leader', 'leader@chitkara.edu.in', 'leader123', 'leader'],
  ].forEach((r, i) => {
    if (!us.some((u) => u.email === r[1])) {
      us.push({
        name: r[0],
        email: r[1],
        roll: '241000000' + i,
        pw: r[2],
        role: r[3],
        club: r[3] === 'leader' ? 'athletica' : '',
        clubs: [],
        events: [],
      });
    }
  });
  S.set('cc_users', us);
  return us;
}

export function AppProvider({ children }) {
  const [users, setUsers] = useState(initUsers);
  const [user, setUser] = useState(() => S.get('cc_user', null));
  const [apiEvents, setApiEvents] = useState([]);
  const [customEvents, setCustomEvents] = useState(() => S.get('cc_events', []));
  const [eventsStatus, setEventsStatus] = useState('loading'); // loading | success | error
  const [eventsError, setEventsError] = useState('');
  const [toastState, setToastState] = useState({ message: '', show: false });
  const [ticketEventId, setTicketEventId] = useState(null);
  const [finderOpen, setFinderOpen] = useState(false);

  const toastTimerRef = useRef(null);
  const navigate = useNavigate();
  const location = useLocation();

  const showToast = useCallback((message) => {
    setToastState({ message, show: true });
    clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastState((prev) => ({ ...prev, show: false }));
    }, 2400);
  }, []);

  useEffect(() => {
    return () => clearTimeout(toastTimerRef.current);
  }, []);

  // Load events from the REST API (public/api/events.json)
  const loadEvents = useCallback(async () => {
    setEventsStatus('loading');
    try {
      const res = await fetch('/api/events.json');
      if (!res.ok) throw new Error('Server error ' + res.status);
      setApiEvents(await res.json());
      setEventsStatus('success');
    } catch (err) {
      setEventsError(err.message);
      setEventsStatus('error');
    }
  }, []);

  useEffect(() => {
    loadEvents();
  }, [loadEvents]);

  const events = useMemo(() => [...apiEvents, ...customEvents], [apiEvents, customEvents]);

  const saveUser = useCallback((u) => {
    S.set('cc_user', u);
    const updatedUsers = S.get('cc_users', []).map((x) => (x.email === u.email ? u : x));
    S.set('cc_users', updatedUsers);
    setUser(u);
    setUsers(updatedUsers);
  }, []);

  const needLogin = useCallback(() => {
    showToast('Please log in first');
    const nextPath = location.pathname + location.search;
    setTimeout(() => {
      navigate('/login?next=' + encodeURIComponent(nextPath));
    }, 700);
  }, [location.pathname, location.search, navigate, showToast]);

  const isJoined = useCallback((c) => (user?.clubs || []).includes(c.id), [user]);
  const isReg = useCallback((e) => (user?.events || []).includes(e.id), [user]);
  const clubMembers = useCallback((c) => c.m + (isJoined(c) ? 1 : 0), [isJoined]);
  const eventTaken = useCallback((e) => e.n + (isReg(e) ? 1 : 0), [isReg]);

  const toggleEvent = useCallback(
    (eventId) => {
      if (!user) return needLogin();
      const k = [...(user.events || [])];
      const i = k.indexOf(eventId);
      if (i < 0) {
        k.push(eventId);
        showToast('Registered for event 🎉');
      } else {
        k.splice(i, 1);
        showToast('Registration cancelled');
      }
      const updated = { ...user, events: k };
      saveUser(updated);
      if (i < 0) {
        setTicketEventId(eventId);
      }
    },
    [needLogin, saveUser, showToast, user],
  );

  const toggleClub = useCallback(
    (clubId) => {
      if (!user) return needLogin();
      const k = [...(user.clubs || [])];
      const i = k.indexOf(clubId);
      if (i < 0) {
        k.push(clubId);
        showToast('Welcome to the club! 🎉');
      } else {
        k.splice(i, 1);
        showToast('You left the club');
      }
      const updated = { ...user, clubs: k };
      saveUser(updated);
    },
    [needLogin, saveUser, showToast, user],
  );

  const openTicket = useCallback(
    (eventId) => {
      if (!user) return needLogin();
      setTicketEventId(eventId);
    },
    [needLogin, user],
  );

  const closeTicket = useCallback(() => {
    setTicketEventId(null);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem('cc_user');
    setUser(null);
    showToast('Logged out');
    setTimeout(() => navigate('/'), 500);
  }, [navigate, showToast]);

  const loginUser = useCallback(
    (identifier, password, next = '/dashboard') => {
      const us = S.get('cc_users', []);
      const id = identifier.trim().toLowerCase();
      const found = us.find(
        (x) => (x.email.toLowerCase() === id || x.roll === id) && x.pw === password,
      );
      if (!found) {
        showToast('Wrong email or password. Try demo@chitkara.edu.in / demo123');
        return false;
      }
      S.set('cc_user', found);
      setUser(found);
      setUsers(us);
      showToast('Welcome back!');
      setTimeout(() => navigate(next), 600);
      return true;
    },
    [navigate, showToast],
  );

  const registerUser = useCallback(
    ({ fullname, email, roll, pw, club, year, reason }, next = '/dashboard') => {
      const us = S.get('cc_users', []);
      const em = email.trim().toLowerCase();
      if (us.some((x) => x.email === em)) {
        showToast('An account with this email already exists');
        return false;
      }
      const newUser = {
        name: fullname.trim(),
        email: em,
        roll: roll.trim(),
        pw,
        clubs: CLUBS.some((c) => c.id === club) ? [club] : [],
        events: [],
        role: 'student',
        year,
        reason,
      };
      const updatedUsers = [...us, newUser];
      S.set('cc_users', updatedUsers);
      S.set('cc_user', newUser);
      setUsers(updatedUsers);
      setUser(newUser);
      showToast('Account created!');
      setTimeout(() => navigate(next), 600);
      return true;
    },
    [navigate, showToast],
  );

  const addCustomEvent = useCallback(
    (newEvent) => {
      S.set('cc_events', [...S.get('cc_events', []), newEvent]);
      setCustomEvents((prev) => [...prev, newEvent]);
      showToast('Event published 🎉');
    },
    [showToast],
  );

  const deleteCustomEvent = useCallback(
    (eventId) => {
      S.set(
        'cc_events',
        S.get('cc_events', []).filter((e) => e.id !== eventId),
      );
      setCustomEvents((prev) => prev.filter((e) => e.id !== eventId));
      showToast('Event deleted');
    },
    [showToast],
  );

  const value = {
    clubs: CLUBS,
    events,
    users,
    user,
    toastState,
    showToast,
    needLogin,
    isJoined,
    isReg,
    clubMembers,
    eventTaken,
    toggleEvent,
    toggleClub,
    openTicket,
    closeTicket,
    ticketEventId,
    finderOpen,
    setFinderOpen,
    logout,
    loginUser,
    registerUser,
    addCustomEvent,
    deleteCustomEvent,
    eventsStatus,
    eventsError,
    reloadEvents: loadEvents,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
}

export function useApp() {
  const ctx = useContext(AppContext);
  if (!ctx) throw new Error('useApp must be used inside AppProvider');
  return ctx;
}
