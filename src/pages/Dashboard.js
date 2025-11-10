import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Shield, 
  Activity,
  CheckCircle,
  RefreshCw,
  Settings,
  Clock,
  Upload,
  Search,
  Bell,
  Star,
  Award,
  Target,
  Sparkles,
  Globe,
  Download,
  X,
  Chrome,
  Firefox,
  ArrowRight,
  Zap
} from 'lucide-react';
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell, AreaChart, Area } from 'recharts';
import { useAuth } from '../contexts/MockAuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const [showExtensionModal, setShowExtensionModal] = useState(false);
  const [stats] = useState({
    totalScans: 1247,
    accurateDetections: 1224,
    threatsBlocked: 89,
    timesSaved: 156
  });

  const [recentActivity] = useState([
    { id: 1, type: 'scan', file: 'suspicious_video.mp4', result: 'deepfake', confidence: 94, time: '2 min ago' },
    { id: 2, type: 'scan', file: 'profile_image.jpg', result: 'authentic', confidence: 98, time: '5 min ago' },
    { id: 3, type: 'scan', file: 'news_audio.wav', result: 'synthetic', confidence: 87, time: '12 min ago' },
    { id: 4, type: 'scan', file: 'document.pdf', result: 'authentic', confidence: 99, time: '1 hour ago' }
  ]);

  const [weeklyData] = useState([
    { day: 'Mon', scans: 45, threats: 3, accuracy: 98 },
    { day: 'Tue', scans: 52, threats: 5, accuracy: 97 },
    { day: 'Wed', scans: 38, threats: 2, accuracy: 99 },
    { day: 'Thu', scans: 61, threats: 7, accuracy: 96 },
    { day: 'Fri', scans: 49, threats: 4, accuracy: 98 },
    { day: 'Sat', scans: 33, threats: 1, accuracy: 99 },
    { day: 'Sun', scans: 28, threats: 2, accuracy: 98 }
  ]);

  const [detectionTypes] = useState([
    { name: 'Deepfake Video', value: 45, color: '#ef4444' },
    { name: 'Synthetic Audio', value: 28, color: '#f59e0b' },
    { name: 'Manipulated Image', value: 23, color: '#10b981' },
    { name: 'AI Generated Text', value: 15, color: '#3b82f6' }
  ]);

  const quickActions = [
    { icon: Upload, label: 'Quick Scan', description: 'Upload and analyze media', color: 'from-blue-500 to-cyan-500' },
    { icon: Search, label: 'Batch Analysis', description: 'Process multiple files', color: 'from-purple-500 to-pink-500' },
    { icon: Shield, label: 'Security Report', description: 'Generate safety report', color: 'from-green-500 to-emerald-500' },
    { icon: Settings, label: 'Preferences', description: 'Customize settings', color: 'from-orange-500 to-red-500' }
  ];

  const achievements = [
    { icon: Award, title: 'Truth Seeker', description: '100+ successful detections', unlocked: true },
    { icon: Target, title: 'Eagle Eye', description: '95%+ accuracy rate', unlocked: true },
    { icon: Sparkles, title: 'AI Guardian', description: 'Prevented 50+ threats', unlocked: true },
    { icon: Globe, title: 'Community Hero', description: 'Shared 10+ reports', unlocked: false }
  ];

  const handleDownloadExtension = async () => {
    try {
      // Download the extension zip file
      const link = document.createElement('a');
      link.href = '/browser-extension/truelens-extension.zip';
      link.download = 'TrueLens-Browser-Extension.zip';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      
      // Close modal after successful download
      setTimeout(() => {
        setShowExtensionModal(false);
      }, 1000);
      
    } catch (error) {
      console.error('Download failed:', error);
      alert('Download failed. Please try again.');
    }
  };


  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: {
        type: "spring",
        stiffness: 100
      }
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Primary gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/20 via-purple-800/30 to-indigo-900/20" />
        
        {/* Subtle animated orbs */}
        <motion.div
          animate={{
            scale: [1, 1.1, 1],
            opacity: [0.1, 0.3, 0.1],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-10 right-10 w-96 h-96 bg-gradient-to-r from-blue-500/10 to-purple-500/10 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1.1, 1, 1.1],
            opacity: [0.1, 0.2, 0.1],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-10 left-10 w-80 h-80 bg-gradient-to-r from-purple-500/10 to-pink-500/10 rounded-full blur-3xl"
        />
      </div>
      

      <motion.div
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="w-full relative z-10 p-4 pb-8"
      >
        {/* Header */}
        <motion.div variants={itemVariants} className="mb-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div>
              <h1 className="text-4xl font-bold text-white mb-2">
                Welcome back, <span className="gradient-text">{user?.name || 'User'}</span>
              </h1>
              <p className="text-gray-400 text-lg">
                Your digital truth detection dashboard
              </p>
            </div>
            <div className="flex items-center space-x-4 mt-4 lg:mt-0">
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setShowExtensionModal(true)}
                className="relative inline-flex items-center justify-center px-6 py-3 text-sm font-semibold text-white transition-all duration-300 ease-out rounded-lg bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-500 hover:via-emerald-500 hover:to-teal-500 shadow-lg hover:shadow-green-500/25 border border-white/20"
              >
                <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 rounded-lg blur opacity-30 group-hover:opacity-50 transition-opacity duration-300 animate-pulse"></span>
                <span className="relative flex items-center">
                  <Download className="h-4 w-4 mr-2" />
                  Download Extension
                </span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-button flex items-center space-x-2"
              >
                <RefreshCw className="h-4 w-4" />
                <span>Refresh</span>
              </motion.button>
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="glass-button flex items-center space-x-2"
              >
                <Bell className="h-4 w-4" />
                <span>Alerts</span>
              </motion.button>
            </div>
          </div>
        </motion.div>

        {/* Stats Cards */}
        <motion.div variants={itemVariants} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className="glass-card p-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 rounded-full -mr-10 -mt-10" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <Eye className="h-8 w-8 text-blue-400" />
                <span className="text-2xl font-bold text-white">{stats.totalScans.toLocaleString()}</span>
              </div>
              <h3 className="text-gray-300 font-medium">Total Scans</h3>
              <p className="text-green-400 text-sm mt-1">+12% this week</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className="glass-card p-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-green-500/20 to-emerald-500/20 rounded-full -mr-10 -mt-10" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <CheckCircle className="h-8 w-8 text-green-400" />
                <span className="text-2xl font-bold text-white">{stats.accurateDetections.toLocaleString()}</span>
              </div>
              <h3 className="text-gray-300 font-medium">Accurate Detections</h3>
              <p className="text-green-400 text-sm mt-1">98.2% accuracy</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className="glass-card p-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-red-500/20 to-orange-500/20 rounded-full -mr-10 -mt-10" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <Shield className="h-8 w-8 text-red-400" />
                <span className="text-2xl font-bold text-white">{stats.threatsBlocked}</span>
              </div>
              <h3 className="text-gray-300 font-medium">Threats Blocked</h3>
              <p className="text-red-400 text-sm mt-1">-5% this week</p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.02, y: -5 }}
            className="glass-card p-6 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-gradient-to-br from-purple-500/20 to-pink-500/20 rounded-full -mr-10 -mt-10" />
            <div className="relative">
              <div className="flex items-center justify-between mb-4">
                <Clock className="h-8 w-8 text-purple-400" />
                <span className="text-2xl font-bold text-white">{stats.timesSaved}h</span>
              </div>
              <h3 className="text-gray-300 font-medium">Time Saved</h3>
              <p className="text-purple-400 text-sm mt-1">Manual verification</p>
            </div>
          </motion.div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div variants={itemVariants} className="mb-6">
          <h2 className="text-2xl font-bold text-white mb-6">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {quickActions.map((action, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                whileTap={{ scale: 0.95 }}
                className="glass-card p-6 cursor-pointer group relative overflow-hidden"
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${action.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                <div className="relative">
                  <action.icon className="h-8 w-8 text-primary-400 mb-4 group-hover:scale-110 transition-transform duration-300" />
                  <h3 className="text-white font-semibold mb-2">{action.label}</h3>
                  <p className="text-gray-400 text-sm">{action.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
          {/* Weekly Activity Chart */}
          <motion.div variants={itemVariants} className="lg:col-span-2">
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Weekly Activity</h3>
                <div className="flex space-x-2">
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-primary-500 rounded-full" />
                    <span className="text-gray-400 text-sm">Scans</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-3 h-3 bg-red-500 rounded-full" />
                    <span className="text-gray-400 text-sm">Threats</span>
                  </div>
                </div>
              </div>
              <div className="h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={weeklyData}>
                    <defs>
                      <linearGradient id="scansGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                      </linearGradient>
                      <linearGradient id="threatsGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                    <XAxis dataKey="day" stroke="#9ca3af" />
                    <YAxis stroke="#9ca3af" />
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(17, 24, 39, 0.8)', 
                        border: '1px solid rgba(75, 85, 99, 0.3)',
                        borderRadius: '8px'
                      }} 
                    />
                    <Area
                      type="monotone"
                      dataKey="scans"
                      stroke="#3b82f6"
                      fillOpacity={1}
                      fill="url(#scansGradient)"
                      strokeWidth={2}
                    />
                    <Area
                      type="monotone"
                      dataKey="threats"
                      stroke="#ef4444"
                      fillOpacity={1}
                      fill="url(#threatsGradient)"
                      strokeWidth={2}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </div>
          </motion.div>

          {/* Detection Types */}
          <motion.div variants={itemVariants}>
            <div className="glass-card p-6">
              <h3 className="text-xl font-semibold text-white mb-6">Detection Types</h3>
              <div className="h-64">
                <ResponsiveContainer width="100%" height="100%">
                  <RechartsPieChart>
                    <Pie
                      data={detectionTypes}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={80}
                      paddingAngle={5}
                      dataKey="value"
                    >
                      {detectionTypes.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={entry.color} />
                      ))}
                    </Pie>
                    <Tooltip 
                      contentStyle={{ 
                        backgroundColor: 'rgba(17, 24, 39, 0.8)', 
                        border: '1px solid rgba(75, 85, 99, 0.3)',
                        borderRadius: '8px'
                      }} 
                    />
                  </RechartsPieChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-2 mt-4">
                {detectionTypes.map((type, index) => (
                  <div key={index} className="flex items-center justify-between">
                    <div className="flex items-center space-x-2">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: type.color }} />
                      <span className="text-gray-300 text-sm">{type.name}</span>
                    </div>
                    <span className="text-white font-medium">{type.value}%</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Recent Activity */}
          <motion.div variants={itemVariants}>
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Recent Activity</h3>
                <Activity className="h-5 w-5 text-primary-400" />
              </div>
              <div className="space-y-4">
                {recentActivity.map((activity) => (
                  <motion.div
                    key={activity.id}
                    whileHover={{ x: 5 }}
                    className="flex items-center justify-between p-4 rounded-lg bg-white/5 hover:bg-white/10 transition-colors duration-200"
                  >
                    <div className="flex items-center space-x-3">
                      <div className={`w-3 h-3 rounded-full ${
                        activity.result === 'authentic' ? 'bg-green-400' : 
                        activity.result === 'deepfake' || activity.result === 'synthetic' ? 'bg-red-400' : 'bg-yellow-400'
                      }`} />
                      <div>
                        <p className="text-white font-medium">{activity.file}</p>
                        <p className="text-gray-400 text-sm">
                          {activity.result} ({activity.confidence}% confidence)
                        </p>
                      </div>
                    </div>
                    <span className="text-gray-500 text-sm">{activity.time}</span>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div variants={itemVariants}>
            <div className="glass-card p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Achievements</h3>
                <Star className="h-5 w-5 text-yellow-400" />
              </div>
              <div className="space-y-4">
                {achievements.map((achievement, index) => (
                  <motion.div
                    key={index}
                    whileHover={{ scale: 1.02 }}
                    className={`flex items-center space-x-4 p-4 rounded-lg transition-colors duration-200 ${
                      achievement.unlocked 
                        ? 'bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20' 
                        : 'bg-white/5 border border-gray-600/20'
                    }`}
                  >
                    <achievement.icon className={`h-8 w-8 ${
                      achievement.unlocked ? 'text-yellow-400' : 'text-gray-500'
                    }`} />
                    <div className="flex-1">
                      <h4 className={`font-semibold ${
                        achievement.unlocked ? 'text-white' : 'text-gray-400'
                      }`}>
                        {achievement.title}
                      </h4>
                      <p className="text-gray-500 text-sm">{achievement.description}</p>
                    </div>
                    {achievement.unlocked && (
                      <CheckCircle className="h-5 w-5 text-green-400" />
                    )}
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </motion.div>

      {/* Extension Download Modal */}
      {showExtensionModal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 p-4"
          onClick={() => setShowExtensionModal(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: "spring", duration: 0.5 }}
            className="bg-gradient-to-br from-slate-800 via-purple-800 to-slate-800 rounded-2xl p-8 max-w-2xl w-full mx-auto shadow-2xl border border-white/20 relative overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Background Animation */}
            <div className="absolute inset-0">
              <motion.div
                animate={{
                  scale: [1, 1.1, 1],
                  opacity: [0.1, 0.2, 0.1],
                }}
                transition={{
                  duration: 4,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="absolute top-0 right-0 w-64 h-64 bg-gradient-to-r from-green-500/20 to-emerald-500/20 rounded-full blur-3xl"
              />
            </div>

            {/* Close Button */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setShowExtensionModal(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-white/10 hover:bg-white/20 transition-colors duration-200"
            >
              <X className="h-5 w-5 text-white" />
            </motion.button>

            <div className="relative z-10">
              {/* Header */}
              <div className="text-center mb-8">
                <motion.div
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: 0.2, type: "spring" }}
                  className="w-16 h-16 mx-auto mb-4 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center shadow-lg"
                >
                  <Download className="h-8 w-8 text-white" />
                </motion.div>
                <h2 className="text-3xl font-bold text-white mb-2">TrueLens Browser Extension</h2>
                <p className="text-gray-300">Detect deepfakes directly in your browser</p>
              </div>

              {/* Features */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="backdrop-blur-sm bg-white/5 rounded-lg p-4 border border-white/10"
                >
                  <Zap className="h-6 w-6 text-yellow-400 mb-2" />
                  <h3 className="text-white font-semibold mb-1">Real-time Detection</h3>
                  <p className="text-gray-400 text-sm">Analyze media as you browse</p>
                </motion.div>
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="backdrop-blur-sm bg-white/5 rounded-lg p-4 border border-white/10"
                >
                  <Shield className="h-6 w-6 text-blue-400 mb-2" />
                  <h3 className="text-white font-semibold mb-1">Privacy First</h3>
                  <p className="text-gray-400 text-sm">No data stored locally</p>
                </motion.div>
                <motion.div
                  initial={{ x: -20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="backdrop-blur-sm bg-white/5 rounded-lg p-4 border border-white/10"
                >
                  <Chrome className="h-6 w-6 text-green-400 mb-2" />
                  <h3 className="text-white font-semibold mb-1">Chrome Compatible</h3>
                  <p className="text-gray-400 text-sm">Works with Chrome & Edge</p>
                </motion.div>
                <motion.div
                  initial={{ x: 20, opacity: 0 }}
                  animate={{ x: 0, opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="backdrop-blur-sm bg-white/5 rounded-lg p-4 border border-white/10"
                >
                  <Eye className="h-6 w-6 text-purple-400 mb-2" />
                  <h3 className="text-white font-semibold mb-1">Easy to Use</h3>
                  <p className="text-gray-400 text-sm">Right-click to analyze</p>
                </motion.div>
              </div>

              {/* Instructions */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.7 }}
                className="backdrop-blur-sm bg-white/5 rounded-lg p-6 border border-white/10 mb-6"
              >
                <h3 className="text-white font-semibold mb-4 flex items-center">
                  <Settings className="h-5 w-5 mr-2 text-blue-400" />
                  Installation Instructions
                </h3>
                <ol className="text-gray-300 space-y-2 text-sm">
                  <li className="flex items-start">
                    <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">1</span>
                    Download the extension file by clicking the button below
                  </li>
                  <li className="flex items-start">
                    <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">2</span>
                    Open Chrome and go to <code className="bg-black/30 px-2 py-1 rounded text-green-400">chrome://extensions/</code>
                  </li>
                  <li className="flex items-start">
                    <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">3</span>
                    Enable "Developer mode" in the top right corner
                  </li>
                  <li className="flex items-start">
                    <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">4</span>
                    Click "Load unpacked" and select the extracted extension folder
                  </li>
                  <li className="flex items-start">
                    <span className="bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-full w-5 h-5 flex items-center justify-center text-xs font-bold mr-3 mt-0.5">5</span>
                    Right-click on any image or video to analyze with TrueLens
                  </li>
                </ol>
              </motion.div>

              {/* Download Button */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.8 }}
                className="text-center"
              >
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleDownloadExtension}
                  className="group relative inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-white transition-all duration-300 ease-out rounded-full bg-gradient-to-r from-green-600 via-emerald-600 to-teal-600 hover:from-green-500 hover:via-emerald-500 hover:to-teal-500 shadow-2xl hover:shadow-green-500/25 border border-white/20"
                >
                  <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-green-400 via-emerald-400 to-teal-400 rounded-full blur opacity-40 group-hover:opacity-70 transition-opacity duration-300 animate-pulse"></span>
                  <span className="relative flex items-center">
                    <Download className="h-5 w-5 mr-2" />
                    Download Extension
                    <ArrowRight className="ml-2 h-5 w-5 transform group-hover:translate-x-1 transition-transform duration-300" />
                  </span>
                </motion.button>
                <p className="text-gray-400 text-sm mt-3">
                  Free • Compatible with Chrome & Edge • No signup required
                </p>
              </motion.div>
            </div>
          </motion.div>
        </motion.div>
      )}

    </div>
  );
};

export default Dashboard;
