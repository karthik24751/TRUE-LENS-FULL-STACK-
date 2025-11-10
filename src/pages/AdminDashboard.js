import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Activity, 
  TrendingUp, 
  Shield, 
  AlertTriangle,
  CheckCircle,
  XCircle,
  BarChart3,
  PieChart,
  Calendar,
  Download,
  RefreshCw,
  Settings,
  Eye,
  Clock,
  Database,
  Server,
  Zap
} from 'lucide-react';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart as RechartsPieChart, Pie, Cell, BarChart, Bar } from 'recharts';
import axios from 'axios';
import toast from 'react-hot-toast';

const AdminDashboard = () => {
  const [stats, setStats] = useState(null);
  const [userStats, setUserStats] = useState([]);
  const [analysisStats, setAnalysisStats] = useState([]);
  const [trendData, setTrendData] = useState([]);
  const [systemHealth, setSystemHealth] = useState(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [statsRes, usersRes, analysisRes, trendsRes, healthRes] = await Promise.all([
        axios.get('/admin/stats'),
        axios.get('/admin/users?limit=10'),
        axios.get('/admin/analyses'),
        axios.get('/admin/trends?days=30'),
        axios.get('/admin/system-health')
      ]);

      setStats(statsRes.data);
      setUserStats(usersRes.data);
      setAnalysisStats(analysisRes.data);
      setTrendData(trendsRes.data);
      setSystemHealth(healthRes.data);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      toast.error('Failed to load dashboard data');
    } finally {
      setLoading(false);
    }
  };

  const refreshData = async () => {
    setRefreshing(true);
    await fetchDashboardData();
    setRefreshing(false);
    toast.success('Dashboard refreshed');
  };

  const COLORS = ['#3b82f6', '#8b5cf6', '#ef4444', '#10b981', '#f59e0b'];

  const pieData = analysisStats.map((stat, index) => ({
    name: stat.media_type,
    value: stat.total_count,
    color: COLORS[index % COLORS.length]
  }));

  const verdictData = stats ? [
    { name: 'Real', value: stats.total_real_detected, color: '#10b981' },
    { name: 'AI Generated', value: stats.total_fake_detected, color: '#ef4444' },
    { name: 'Uncertain', value: Math.max(0, stats.total_analyses - stats.total_real_detected - stats.total_fake_detected), color: '#f59e0b' }
  ] : [];

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-4xl font-bold gradient-text mb-2"
            >
              Admin Dashboard
            </motion.h1>
            <p className="text-gray-400">
              System overview and management console
            </p>
          </div>
          
          <div className="flex space-x-4">
            <button
              onClick={refreshData}
              disabled={refreshing}
              className="glass-button flex items-center space-x-2"
            >
              <RefreshCw className={`h-4 w-4 ${refreshing ? 'animate-spin' : ''}`} />
              <span>Refresh</span>
            </button>
            
            <button className="px-4 py-2 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-colors duration-200 flex items-center space-x-2">
              <Download className="h-4 w-4" />
              <span>Export</span>
            </button>
          </div>
        </div>

        {/* Key Metrics */}
        {stats && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8"
          >
            <div className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Users</p>
                  <p className="text-2xl font-bold text-white">{stats.total_users.toLocaleString()}</p>
                  <p className="text-green-400 text-sm">+{stats.new_users_today} today</p>
                </div>
                <Users className="h-8 w-8 text-primary-400" />
              </div>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Total Analyses</p>
                  <p className="text-2xl font-bold text-white">{stats.total_analyses.toLocaleString()}</p>
                  <p className="text-blue-400 text-sm">+{stats.analyses_today} today</p>
                </div>
                <Activity className="h-8 w-8 text-blue-400" />
              </div>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Avg Confidence</p>
                  <p className="text-2xl font-bold text-white">{stats.avg_confidence_score.toFixed(1)}%</p>
                  <p className="text-accent-400 text-sm">Model accuracy</p>
                </div>
                <TrendingUp className="h-8 w-8 text-accent-400" />
              </div>
            </div>

            <div className="glass-card p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm">Active Alerts</p>
                  <p className="text-2xl font-bold text-white">{stats.active_alerts}</p>
                  <p className="text-red-400 text-sm">Requires attention</p>
                </div>
                <AlertTriangle className="h-8 w-8 text-red-400" />
              </div>
            </div>
          </motion.div>
        )}

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* Trend Chart */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <BarChart3 className="h-5 w-5 mr-2" />
              Analysis Trends (30 Days)
            </h3>
            
            <ResponsiveContainer width="100%" height={300}>
              <LineChart data={trendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#374151" />
                <XAxis 
                  dataKey="date" 
                  stroke="#9CA3AF"
                  fontSize={12}
                  tickFormatter={(value) => new Date(value).toLocaleDateString()}
                />
                <YAxis stroke="#9CA3AF" fontSize={12} />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: 'rgba(0, 0, 0, 0.8)', 
                    border: '1px solid rgba(255, 255, 255, 0.2)',
                    borderRadius: '8px'
                  }}
                />
                <Line 
                  type="monotone" 
                  dataKey="analyses_count" 
                  stroke="#3b82f6" 
                  strokeWidth={2}
                  name="Total Analyses"
                />
                <Line 
                  type="monotone" 
                  dataKey="fake_count" 
                  stroke="#ef4444" 
                  strokeWidth={2}
                  name="AI Detected"
                />
                <Line 
                  type="monotone" 
                  dataKey="real_count" 
                  stroke="#10b981" 
                  strokeWidth={2}
                  name="Real Content"
                />
              </LineChart>
            </ResponsiveContainer>
          </motion.div>

          {/* Media Type Distribution */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <PieChart className="h-5 w-5 mr-2" />
              Media Type Distribution
            </h3>
            
            <ResponsiveContainer width="100%" height={300}>
              <RechartsPieChart>
                <Pie
                  data={pieData}
                  cx="50%"
                  cy="50%"
                  outerRadius={80}
                  fill="#8884d8"
                  dataKey="value"
                  label={({ name, percent }) => `${name} ${(percent * 100).toFixed(0)}%`}
                >
                  {pieData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip />
              </RechartsPieChart>
            </ResponsiveContainer>
          </motion.div>
        </div>

        {/* System Health & User Stats */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-8">
          {/* System Health */}
          {systemHealth && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.4 }}
              className="glass-card p-6"
            >
              <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
                <Server className="h-5 w-5 mr-2" />
                System Health
              </h3>
              
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Database Status</span>
                  <div className="flex items-center space-x-2">
                    <div className={`w-2 h-2 rounded-full ${
                      systemHealth.database_status === 'healthy' ? 'bg-green-400' : 'bg-red-400'
                    }`}></div>
                    <span className={`text-sm ${
                      systemHealth.database_status === 'healthy' ? 'text-green-400' : 'text-red-400'
                    }`}>
                      {systemHealth.database_status}
                    </span>
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Avg Processing Time</span>
                  <span className="text-white">{systemHealth.avg_processing_time?.toFixed(2)}s</span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Error Rate (24h)</span>
                  <span className={`${
                    systemHealth.error_rate < 5 ? 'text-green-400' : 
                    systemHealth.error_rate < 10 ? 'text-yellow-400' : 'text-red-400'
                  }`}>
                    {systemHealth.error_rate?.toFixed(1)}%
                  </span>
                </div>

                <div className="flex items-center justify-between">
                  <span className="text-gray-400">Analyses (24h)</span>
                  <span className="text-white">{systemHealth.total_analyses_24h}</span>
                </div>
              </div>
            </motion.div>
          )}

          {/* Recent Users */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="glass-card p-6"
          >
            <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
              <Users className="h-5 w-5 mr-2" />
              Recent Users
            </h3>
            
            <div className="space-y-3">
              {userStats.slice(0, 5).map((user, index) => (
                <div key={user.id} className="flex items-center justify-between">
                  <div className="flex items-center space-x-3">
                    <div className="w-8 h-8 bg-gradient-to-r from-primary-500 to-accent-500 rounded-full flex items-center justify-center text-white text-sm font-medium">
                      {user.name.charAt(0).toUpperCase()}
                    </div>
                    <div>
                      <p className="text-white text-sm font-medium">{user.name}</p>
                      <p className="text-gray-400 text-xs">{user.email}</p>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <p className="text-white text-sm">{user.total_analyses}</p>
                    <p className="text-gray-400 text-xs">analyses</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Analysis Statistics Table */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-card p-6"
        >
          <h3 className="text-lg font-semibold text-white mb-4 flex items-center">
            <Eye className="h-5 w-5 mr-2" />
            Analysis Statistics by Media Type
          </h3>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-white/10">
                  <th className="text-left text-gray-400 py-3">Media Type</th>
                  <th className="text-left text-gray-400 py-3">Total</th>
                  <th className="text-left text-gray-400 py-3">Real</th>
                  <th className="text-left text-gray-400 py-3">AI Generated</th>
                  <th className="text-left text-gray-400 py-3">Avg Confidence</th>
                  <th className="text-left text-gray-400 py-3">Avg Time</th>
                </tr>
              </thead>
              <tbody>
                {analysisStats.map((stat, index) => (
                  <tr key={stat.media_type} className="border-b border-white/5">
                    <td className="py-3">
                      <span className="text-white capitalize">{stat.media_type}</span>
                    </td>
                    <td className="py-3 text-white">{stat.total_count.toLocaleString()}</td>
                    <td className="py-3">
                      <span className="text-green-400">{stat.real_count.toLocaleString()}</span>
                    </td>
                    <td className="py-3">
                      <span className="text-red-400">{stat.fake_count.toLocaleString()}</span>
                    </td>
                    <td className="py-3 text-white">{stat.avg_confidence.toFixed(1)}%</td>
                    <td className="py-3 text-white">{stat.avg_processing_time.toFixed(2)}s</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </motion.div>

        {/* Quick Actions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <button className="glass-card p-6 text-left hover:scale-105 transition-transform duration-300">
            <Settings className="h-8 w-8 text-primary-400 mb-3" />
            <h4 className="text-lg font-semibold text-white mb-2">System Settings</h4>
            <p className="text-gray-400 text-sm">Configure system parameters and thresholds</p>
          </button>

          <button className="glass-card p-6 text-left hover:scale-105 transition-transform duration-300">
            <Shield className="h-8 w-8 text-green-400 mb-3" />
            <h4 className="text-lg font-semibold text-white mb-2">Security Center</h4>
            <p className="text-gray-400 text-sm">Monitor security events and manage access</p>
          </button>

          <button className="glass-card p-6 text-left hover:scale-105 transition-transform duration-300">
            <Database className="h-8 w-8 text-accent-400 mb-3" />
            <h4 className="text-lg font-semibold text-white mb-2">Data Management</h4>
            <p className="text-gray-400 text-sm">Backup, cleanup, and data retention policies</p>
          </button>
        </motion.div>
      </div>
    </div>
  );
};

export default AdminDashboard;
