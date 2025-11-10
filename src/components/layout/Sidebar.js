import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Home, 
  LayoutDashboard,
  Search, 
  BookOpen, 
  MessageSquare, 
  FileText, 
  Shield,
  ChevronLeft,
  ChevronRight,
  Brain
} from 'lucide-react';
import { useAuth } from '../../contexts/MockAuthContext';

const Sidebar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const location = useLocation();
  const { isAuthenticated, isAdmin } = useAuth();

  const menuItems = [
    { path: '/home', icon: Home, label: 'Home', public: true },
    { path: '/dashboard', icon: LayoutDashboard, label: 'Dashboard', auth: true },
    { path: '/ai-modules', icon: Brain, label: 'AI Modules', auth: true },
    { path: '/detector', icon: Search, label: 'AI Detector', auth: true },
    { path: '/awareness', icon: BookOpen, label: 'Awareness', public: true },
    { path: '/community', icon: MessageSquare, label: 'Community', auth: true },
    { path: '/report', icon: FileText, label: 'Reports', auth: true },
    { path: '/admin', icon: Shield, label: 'Admin', admin: true },
  ];

  const filteredItems = menuItems.filter(item => {
    if (item.public) return true;
    if (item.admin) return isAdmin;
    if (item.auth) return isAuthenticated;
    return false;
  });

  return (
    <motion.div
      initial={{ width: isCollapsed ? 64 : 256 }}
      animate={{ width: isCollapsed ? 64 : 256 }}
      transition={{ duration: 0.3 }}
      className="glass-card border-r border-white/10 min-h-screen relative"
    >
      {/* Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsCollapsed(!isCollapsed)}
        className="absolute -right-3 top-6 bg-primary-600 hover:bg-primary-500 text-white rounded-full p-1 shadow-lg transition-colors duration-200"
      >
        {isCollapsed ? (
          <ChevronRight className="h-4 w-4" />
        ) : (
          <ChevronLeft className="h-4 w-4" />
        )}
      </motion.button>

      {/* Navigation Items */}
      <nav className="mt-8 px-4">
        <ul className="space-y-2">
          {filteredItems.map((item) => {
            const isActive = location.pathname === item.path || 
              (item.path === '/report' && location.pathname.startsWith('/report/'));
            
            return (
              <li key={item.path}>
                <Link
                  to={item.path}
                  className={`
                    flex items-center px-3 py-2 rounded-lg transition-all duration-200
                    ${isActive 
                      ? 'bg-gradient-to-r from-primary-600 to-accent-600 text-white shadow-lg' 
                      : 'text-gray-300 hover:text-white hover:bg-white/5'
                    }
                  `}
                >
                  <item.icon className={`h-5 w-5 ${isCollapsed ? '' : 'mr-3'}`} />
                  {!isCollapsed && (
                    <motion.span
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={{ opacity: 0 }}
                      className="font-medium"
                    >
                      {item.label}
                    </motion.span>
                  )}
                  
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute right-0 w-1 h-8 bg-white rounded-l-full"
                    />
                  )}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Quick Stats */}
      {!isCollapsed && isAuthenticated && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="absolute bottom-8 left-4 right-4"
        >
          <div className="glass-card p-4 border border-white/10">
            <h3 className="text-sm font-medium text-gray-300 mb-2">Quick Stats</h3>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Scans Today</span>
                <span className="text-primary-400 font-medium">12</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Accuracy</span>
                <span className="text-green-400 font-medium">98.5%</span>
              </div>
              <div className="flex justify-between text-xs">
                <span className="text-gray-400">Threats Blocked</span>
                <span className="text-red-400 font-medium">3</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </motion.div>
  );
};

export default Sidebar;
