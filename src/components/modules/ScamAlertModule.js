import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  AlertTriangle, Bell, Eye, TrendingUp, Globe, MessageSquare,
  X, Settings, Volume2, VolumeX, Zap, Shield, Clock,
  ExternalLink, RefreshCw, Filter, Search, Star, Hash
} from 'lucide-react';

const ScamAlertModule = ({ isActive, onClose }) => {
  const [alerts, setAlerts] = useState([]);
  const [isMonitoring, setIsMonitoring] = useState(false);
  const [alertSettings, setAlertSettings] = useState({
    sound: true,
    vibration: true,
    realTime: true,
    severity: 'medium'
  });
  const [trendingFakes, setTrendingFakes] = useState([]);
  const [socialFeeds, setSocialFeeds] = useState({
    twitter: [],
    telegram: [],
    reddit: []
  });
  const [filterCategory, setFilterCategory] = useState('all');

  // Mock social media data
  const mockAlerts = [
    {
      id: 1,
      type: 'deepfake',
      severity: 'high',
      platform: 'Twitter',
      content: 'Viral deepfake video of celebrity endorsing crypto scam',
      timestamp: new Date(Date.now() - 300000),
      engagement: 15420,
      verified: false,
      source: '@scammer_account'
    },
    {
      id: 2,
      type: 'voice_clone',
      severity: 'critical',
      platform: 'Telegram',
      content: 'AI-cloned voice message impersonating bank official',
      timestamp: new Date(Date.now() - 600000),
      engagement: 8930,
      verified: false,
      source: 'Crypto Scam Group'
    },
    {
      id: 3,
      type: 'face_swap',
      severity: 'medium',
      platform: 'Reddit',
      content: 'Face-swapped image used in fake news article',
      timestamp: new Date(Date.now() - 900000),
      engagement: 23450,
      verified: true,
      source: 'r/conspiracy'
    }
  ];

  const mockTrends = [
    { keyword: 'AI Celebrity Scam', count: 2847, growth: '+340%', risk: 'high' },
    { keyword: 'Deepfake Investment', count: 1923, growth: '+180%', risk: 'critical' },
    { keyword: 'Voice Clone Bank', count: 1456, growth: '+95%', risk: 'medium' },
    { keyword: 'Fake News AI', count: 3421, growth: '+220%', risk: 'high' }
  ];

  // Start monitoring
  const startMonitoring = () => {
    setIsMonitoring(true);
    
    // Simulate real-time alerts
    const interval = setInterval(() => {
      const newAlert = {
        ...mockAlerts[Math.floor(Math.random() * mockAlerts.length)],
        id: Date.now(),
        timestamp: new Date()
      };
      
      setAlerts(prev => [newAlert, ...prev.slice(0, 9)]);
      
      // Play alert sound if enabled
      if (alertSettings.sound) {
        playAlertSound();
      }
      
      // Vibrate if enabled and supported
      if (alertSettings.vibration && navigator.vibrate) {
        navigator.vibrate([200, 100, 200]);
      }
      
    }, Math.random() * 10000 + 5000); // Random interval 5-15 seconds
    
    return () => clearInterval(interval);
  };

  // Stop monitoring
  const stopMonitoring = () => {
    setIsMonitoring(false);
  };

  // Play alert sound
  const playAlertSound = () => {
    const audioContext = new (window.AudioContext || window.webkitAudioContext)();
    const oscillator = audioContext.createOscillator();
    const gainNode = audioContext.createGain();
    
    oscillator.connect(gainNode);
    gainNode.connect(audioContext.destination);
    
    oscillator.frequency.setValueAtTime(800, audioContext.currentTime);
    oscillator.frequency.setValueAtTime(600, audioContext.currentTime + 0.1);
    
    gainNode.gain.setValueAtTime(0.3, audioContext.currentTime);
    gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.3);
    
    oscillator.start(audioContext.currentTime);
    oscillator.stop(audioContext.currentTime + 0.3);
  };

  // Initialize data
  useEffect(() => {
    if (isActive) {
      setAlerts(mockAlerts);
      setTrendingFakes(mockTrends);
    }
  }, [isActive]);

  // Filter alerts
  const filteredAlerts = alerts.filter(alert => 
    filterCategory === 'all' || alert.type === filterCategory
  );

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'critical': return 'text-red-400 bg-red-500/20';
      case 'high': return 'text-orange-400 bg-orange-500/20';
      case 'medium': return 'text-yellow-400 bg-yellow-500/20';
      default: return 'text-blue-400 bg-blue-500/20';
    }
  };

  const getPlatformIcon = (platform) => {
    switch (platform) {
      case 'Twitter': return '🐦';
      case 'Telegram': return '✈️';
      case 'Reddit': return '🤖';
      default: return '🌐';
    }
  };

  if (!isActive) return null;

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, opacity: 0, y: 20 }}
        animate={{ scale: 1, opacity: 1, y: 0 }}
        exit={{ scale: 0.9, opacity: 0, y: 20 }}
        transition={{ type: "spring", duration: 0.5 }}
        className="bg-gradient-to-br from-slate-900 via-red-900 to-slate-900 rounded-3xl p-8 max-w-7xl w-full mx-auto shadow-2xl border border-red-500/30 relative overflow-hidden max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <motion.button
          whileHover={{ scale: 1.1, rotate: 90 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="absolute top-6 right-6 p-3 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200 z-10"
        >
          <X className="h-6 w-6 text-white" />
        </motion.button>

        <div className="relative z-10">
          {/* Header */}
          <motion.div
            initial={{ y: -20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-center mb-8"
          >
            <motion.div
              animate={{ 
                rotate: 360,
                scale: isMonitoring ? [1, 1.1, 1] : 1
              }}
              transition={{ 
                rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity }
              }}
              className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-red-500 to-orange-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-red-500/50"
            >
              <AlertTriangle className="h-10 w-10 text-white" />
            </motion.div>
            
            <h2 className="text-4xl font-bold text-white mb-2">
              AI Scam & Deepfake Alert System
            </h2>
            <p className="text-red-300 text-lg">
              Real-time monitoring of viral fake trends across social platforms
            </p>
          </motion.div>

          {/* Control Panel */}
          <motion.div
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="grid grid-cols-1 lg:grid-cols-4 gap-6 mb-8"
          >
            {/* Monitoring Control */}
            <div className="backdrop-blur-xl bg-white/10 border border-red-500/30 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Eye className="h-5 w-5 mr-2 text-red-400" />
                Monitoring
              </h3>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={isMonitoring ? stopMonitoring : startMonitoring}
                className={`w-full py-3 rounded-xl font-medium transition-all duration-300 flex items-center justify-center ${
                  isMonitoring 
                    ? 'bg-red-600 hover:bg-red-500 text-white' 
                    : 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-500 hover:to-emerald-500 text-white'
                }`}
              >
                {isMonitoring ? (
                  <>
                    <Eye className="h-5 w-5 mr-2" />
                    Stop Monitoring
                  </>
                ) : (
                  <>
                    <Zap className="h-5 w-5 mr-2" />
                    Start Monitoring
                  </>
                )}
              </motion.button>
              
              {isMonitoring && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="mt-3 text-center"
                >
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="inline-flex items-center text-green-400 text-sm"
                  >
                    <div className="w-2 h-2 bg-green-400 rounded-full mr-2 animate-pulse" />
                    Live Monitoring Active
                  </motion.div>
                </motion.div>
              )}
            </div>

            {/* Alert Settings */}
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Settings className="h-5 w-5 mr-2 text-gray-400" />
                Settings
              </h3>
              
              <div className="space-y-3">
                <label className="flex items-center justify-between">
                  <span className="text-gray-300 text-sm">Sound Alerts</span>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setAlertSettings(prev => ({ ...prev, sound: !prev.sound }))}
                    className={`p-2 rounded-lg transition-colors ${
                      alertSettings.sound ? 'bg-blue-500 text-white' : 'bg-gray-600 text-gray-300'
                    }`}
                  >
                    {alertSettings.sound ? <Volume2 className="h-4 w-4" /> : <VolumeX className="h-4 w-4" />}
                  </motion.button>
                </label>
                
                <label className="flex items-center justify-between">
                  <span className="text-gray-300 text-sm">Vibration</span>
                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => setAlertSettings(prev => ({ ...prev, vibration: !prev.vibration }))}
                    className={`w-12 h-6 rounded-full transition-colors ${
                      alertSettings.vibration ? 'bg-blue-500' : 'bg-gray-600'
                    }`}
                  >
                    <motion.div
                      animate={{ x: alertSettings.vibration ? 24 : 0 }}
                      className="w-6 h-6 bg-white rounded-full shadow-lg"
                    />
                  </motion.button>
                </label>
              </div>
            </div>

            {/* Stats */}
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4">Today's Stats</h3>
              
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Alerts Sent:</span>
                  <span className="text-red-400 font-bold">{alerts.length}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">High Risk:</span>
                  <span className="text-orange-400 font-bold">
                    {alerts.filter(a => a.severity === 'high' || a.severity === 'critical').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400 text-sm">Platforms:</span>
                  <span className="text-blue-400 font-bold">3</span>
                </div>
              </div>
            </div>

            {/* Filter */}
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6">
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Filter className="h-5 w-5 mr-2 text-gray-400" />
                Filter
              </h3>
              
              <select
                value={filterCategory}
                onChange={(e) => setFilterCategory(e.target.value)}
                className="w-full bg-gray-700 border border-gray-600 rounded-lg px-3 py-2 text-white text-sm"
              >
                <option value="all">All Types</option>
                <option value="deepfake">Deepfakes</option>
                <option value="voice_clone">Voice Clones</option>
                <option value="face_swap">Face Swaps</option>
              </select>
            </div>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Real-time Alerts */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-4"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-semibold text-white flex items-center">
                  <Bell className="h-6 w-6 mr-2 text-red-400" />
                  Live Alerts
                </h3>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  onClick={() => setAlerts([])}
                  className="p-2 rounded-lg bg-gray-600 hover:bg-gray-500 text-white"
                >
                  <RefreshCw className="h-4 w-4" />
                </motion.button>
              </div>
              
              <div className="space-y-3 max-h-96 overflow-y-auto">
                <AnimatePresence>
                  {filteredAlerts.map((alert, index) => (
                    <motion.div
                      key={alert.id}
                      initial={{ opacity: 0, x: -20, scale: 0.9 }}
                      animate={{ opacity: 1, x: 0, scale: 1 }}
                      exit={{ opacity: 0, x: 20, scale: 0.9 }}
                      transition={{ delay: index * 0.1 }}
                      className="backdrop-blur-xl bg-white/10 border border-red-500/30 rounded-xl p-4 hover:bg-white/15 transition-colors duration-300"
                    >
                      <div className="flex items-start justify-between mb-2">
                        <div className="flex items-center">
                          <span className="text-2xl mr-3">{getPlatformIcon(alert.platform)}</span>
                          <div>
                            <div className="flex items-center space-x-2">
                              <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                                {alert.severity.toUpperCase()}
                              </span>
                              <span className="text-gray-400 text-xs">{alert.platform}</span>
                            </div>
                            <h4 className="text-white font-medium mt-1">{alert.content}</h4>
                          </div>
                        </div>
                      </div>
                      
                      <div className="flex items-center justify-between text-xs text-gray-400">
                        <span>{alert.source}</span>
                        <div className="flex items-center space-x-3">
                          <span>{alert.engagement.toLocaleString()} views</span>
                          <span>{Math.floor((Date.now() - alert.timestamp) / 60000)}m ago</span>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </AnimatePresence>
                
                {filteredAlerts.length === 0 && (
                  <div className="text-center py-8">
                    <Shield className="h-12 w-12 text-gray-500 mx-auto mb-3" />
                    <p className="text-gray-400">No alerts matching filter</p>
                  </div>
                )}
              </div>
            </motion.div>

            {/* Trending Fake Content */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-4"
            >
              <h3 className="text-xl font-semibold text-white flex items-center">
                <TrendingUp className="h-6 w-6 mr-2 text-orange-400" />
                Trending Fake Content
              </h3>
              
              <div className="space-y-3">
                {trendingFakes.map((trend, index) => (
                  <motion.div
                    key={trend.keyword}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.6 + index * 0.1 }}
                    className="backdrop-blur-xl bg-white/10 border border-orange-500/30 rounded-xl p-4"
                  >
                    <div className="flex items-center justify-between mb-2">
                      <h4 className="text-white font-medium">{trend.keyword}</h4>
                      <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(trend.risk)}`}>
                        {trend.risk.toUpperCase()}
                      </span>
                    </div>
                    
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-400">{trend.count.toLocaleString()} mentions</span>
                      <span className="text-green-400 font-medium">{trend.growth}</span>
                    </div>
                    
                    <div className="mt-2 bg-gray-700 rounded-full h-2 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.min(trend.count / 50, 100)}%` }}
                        transition={{ delay: 0.8 + index * 0.1, duration: 1 }}
                        className={`h-full ${
                          trend.risk === 'critical' ? 'bg-red-500' :
                          trend.risk === 'high' ? 'bg-orange-500' : 'bg-yellow-500'
                        }`}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default ScamAlertModule;
