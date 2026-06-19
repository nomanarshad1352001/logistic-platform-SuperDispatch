import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import Sidebar from './components/Sidebar';
import Login from './pages/Login';
import Dashboard from './pages/Dashboard';
import Orders from './pages/Orders';
import Drivers from './pages/Drivers';
import Customers from './pages/Customers';
import LiveTracking from './pages/LiveTracking';
import Documents from './pages/Documents';
import Payments from './pages/Payments';
import Analytics from './pages/Analytics';
import DriverPortal from './pages/DriverPortal';
import Admin from './pages/Admin';
import Notifications from './pages/Notifications';
import Settings from './pages/Settings';
import Reports from './pages/Reports';
import Team from './pages/Team';
import Fleet from './pages/Fleet';

function AppContent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const { isDark } = useTheme();

  if (!isLoggedIn) {
    return <Login onLogin={() => setIsLoggedIn(true)} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard': return <Dashboard onNavigate={setCurrentPage} />;
      case 'orders': return <Orders />;
      case 'drivers': return <Drivers />;
      case 'customers': return <Customers />;
      case 'tracking': return <LiveTracking />;
      case 'documents': return <Documents />;
      case 'payments': return <Payments />;
      case 'analytics': return <Analytics />;
      case 'reports': return <Reports />;
      case 'driver-portal': return <DriverPortal />;
      case 'admin': return <Admin />;
      case 'team': return <Team />;
      case 'fleet': return <Fleet />;
      case 'settings': return <Settings />;
      case 'notifications': return <Notifications />;
      default: return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className={`min-h-screen ${isDark ? 'bg-slate-900' : 'bg-slate-50/80'}`}>
      <Sidebar
        currentPage={currentPage}
        onNavigate={setCurrentPage}
        collapsed={sidebarCollapsed}
        onToggle={() => setSidebarCollapsed(!sidebarCollapsed)}
        notificationCount={2}
      />

      <motion.main
        animate={{ marginLeft: sidebarCollapsed ? 72 : 260 }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className="min-h-screen"
      >
        <div className="p-6 lg:p-8 max-w-[1440px]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPage}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.3 }}
            >
              {renderPage()}
            </motion.div>
          </AnimatePresence>
        </div>
      </motion.main>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
