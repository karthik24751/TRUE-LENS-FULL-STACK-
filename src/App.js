import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { AuthProvider } from './contexts/MockAuthContext';
import { SocketProvider } from './contexts/SocketContext';
import Navbar from './components/layout/Navbar';
import Sidebar from './components/layout/Sidebar';
import Footer from './components/layout/Footer';
import WelcomePage from './pages/WelcomePage';
import DeveloperIntroPage from './pages/DeveloperIntroPage';
import HomePage from './pages/HomePage';
import Dashboard from './pages/Dashboard';
import AIModulesPage from './pages/AIModulesPage';
import DetectorPage from './pages/DetectorPage';
import AwarenessPage from './pages/AwarenessPage';
import ReportPage from './pages/ReportPage';
import CommunityPage from './pages/CommunityPage';
import AdminDashboard from './pages/AdminDashboard';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import ProtectedRoute from './components/auth/ProtectedRoute';

function App() {
  return (
    <AuthProvider>
      <SocketProvider>
        <Router>
          <Routes>
            {/* Welcome/Intro Screen - No layout */}
            <Route path="/" element={<WelcomePage />} />
            <Route path="/developer-intro" element={<DeveloperIntroPage />} />
            <Route path="/login" element={<LoginPage />} />
            <Route path="/register" element={<RegisterPage />} />
            
            {/* Main App with Layout */}
            <Route path="/home" element={
              <div className="min-h-screen bg-dark-50 text-white">
                <Navbar />
                <div className="flex">
                  <Sidebar />
                  <main className="flex-1 min-h-screen">
                    <HomePage />
                  </main>
                </div>
                <Footer />
                <Toaster 
                  position="top-right"
                  toastOptions={{
                    className: 'glass-card text-white',
                    style: {
                      background: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                    }
                  }}
                />
              </div>
            } />
            <Route 
              path="/dashboard" 
              element={
                <ProtectedRoute>
                  <div className="min-h-screen bg-dark-50 text-white">
                    <Navbar />
                    <div className="flex">
                      <Sidebar />
                      <main className="flex-1 min-h-screen">
                        <Dashboard />
                      </main>
                    </div>
                    <Footer />
                    <Toaster 
                      position="top-right"
                      toastOptions={{
                        className: 'glass-card text-white',
                        style: {
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                        }
                      }}
                    />
                  </div>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/ai-modules" 
              element={
                <ProtectedRoute>
                  <div className="min-h-screen bg-dark-50 text-white">
                    <Navbar />
                    <div className="flex">
                      <Sidebar />
                      <main className="flex-1 min-h-screen">
                        <AIModulesPage />
                      </main>
                    </div>
                    <Footer />
                  </div>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/detector" 
              element={
                <ProtectedRoute>
                  <div className="min-h-screen bg-dark-50 text-white">
                    <Navbar />
                    <div className="flex">
                      <Sidebar />
                      <main className="flex-1 min-h-screen">
                        <DetectorPage />
                      </main>
                    </div>
                    <Footer />
                    <Toaster 
                      position="top-right"
                      toastOptions={{
                        className: 'glass-card text-white',
                        style: {
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                        }
                      }}
                    />
                  </div>
                </ProtectedRoute>
              } 
            />
            <Route path="/awareness" element={
              <div className="min-h-screen bg-dark-50 text-white">
                <Navbar />
                <div className="flex">
                  <Sidebar />
                  <main className="flex-1 min-h-screen">
                    <AwarenessPage />
                  </main>
                </div>
                <Footer />
                <Toaster 
                  position="top-right"
                  toastOptions={{
                    className: 'glass-card text-white',
                    style: {
                      background: 'rgba(255, 255, 255, 0.1)',
                      backdropFilter: 'blur(10px)',
                      border: '1px solid rgba(255, 255, 255, 0.2)',
                    }
                  }}
                />
              </div>
            } />
            <Route 
              path="/report/:id" 
              element={
                <ProtectedRoute>
                  <div className="min-h-screen bg-dark-50 text-white">
                    <Navbar />
                    <div className="flex">
                      <Sidebar />
                      <main className="flex-1 min-h-screen">
                        <ReportPage />
                      </main>
                    </div>
                    <Footer />
                    <Toaster 
                      position="top-right"
                      toastOptions={{
                        className: 'glass-card text-white',
                        style: {
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                        }
                      }}
                    />
                  </div>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/community" 
              element={
                <ProtectedRoute>
                  <div className="min-h-screen bg-dark-50 text-white">
                    <Navbar />
                    <div className="flex">
                      <Sidebar />
                      <main className="flex-1 min-h-screen">
                        <CommunityPage />
                      </main>
                    </div>
                    <Footer />
                    <Toaster 
                      position="top-right"
                      toastOptions={{
                        className: 'glass-card text-white',
                        style: {
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                        }
                      }}
                    />
                  </div>
                </ProtectedRoute>
              } 
            />
            <Route 
              path="/admin" 
              element={
                <ProtectedRoute adminOnly>
                  <div className="min-h-screen bg-dark-50 text-white">
                    <Navbar />
                    <div className="flex">
                      <Sidebar />
                      <main className="flex-1 min-h-screen">
                        <AdminDashboard />
                      </main>
                    </div>
                    <Footer />
                    <Toaster 
                      position="top-right"
                      toastOptions={{
                        className: 'glass-card text-white',
                        style: {
                          background: 'rgba(255, 255, 255, 0.1)',
                          backdropFilter: 'blur(10px)',
                          border: '1px solid rgba(255, 255, 255, 0.2)',
                        }
                      }}
                    />
                  </div>
                </ProtectedRoute>
              } 
            />
          </Routes>
        </Router>
      </SocketProvider>
    </AuthProvider>
  );
}

export default App;
