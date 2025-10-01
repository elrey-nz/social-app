import { BrowserRouter as Router, Routes, Route, useLocation } from 'react-router-dom';
import { useState } from 'react';
import Navigation from './components/Navigation';
import EventsPage from './pages/EventsPage';
import EventPlannerPage from './pages/EventPlannerPage';
import MessagingPage from './pages/MessagingPage';
import NetworkPage from './pages/NetworkPage';
import HomePage from './pages/HomePage';
import ConnectPage from './pages/ConnectPage';
import { ThemeProvider } from './contexts/ThemeContext';
import { mockEvents, type Event, type Chat } from './data/mockData';
import './App.css';

function AppContent() {
  const location = useLocation();
  const isEventsPage = location.pathname === '/events';
  const [events, setEvents] = useState<Event[]>(mockEvents);

  const handleEventCreated = (newEvent: Event) => {
    console.log('Event created:', newEvent);
  };

  const handleChatCreated = (newChat: Chat) => {
    console.log('Chat created:', newChat);
  };

  const handleEventsUpdate = (updatedEvents: Event[]) => {
    setEvents(updatedEvents);
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
      <Navigation />
      <main className={isEventsPage ? "" : "max-w-7xl mx-auto py-6 sm:px-6 lg:px-8"}>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/events" element={<EventsPage events={events} onEventsUpdate={handleEventsUpdate} onChatCreated={handleChatCreated} />} />
          <Route path="/planner" element={<EventPlannerPage onEventCreated={handleEventCreated} />} />
          <Route path="/messaging" element={<MessagingPage />} />
          <Route path="/network" element={<NetworkPage />} />
          <Route path="/connect" element={<ConnectPage />} />
        </Routes>
      </main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Router>
        <AppContent />
      </Router>
    </ThemeProvider>
  );
}

export default App;
