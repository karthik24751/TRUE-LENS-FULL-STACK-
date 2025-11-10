import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Shield, 
  Zap,
  ArrowRight,
  Sparkles,
  Brain,
  Globe,
  CheckCircle
} from 'lucide-react';

const WelcomePage = () => {
  const [currentFeature, setCurrentFeature] = useState(0);

  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Detection',
      description: 'Advanced machine learning models detect deepfakes with 98.5% accuracy',
      color: 'text-blue-400'
    },
    {
      icon: Zap,
      title: 'Real-Time Analysis',
      description: 'Get instant results with live progress updates and detailed reports',
      color: 'text-yellow-400'
    },
    {
      icon: Shield,
      title: 'Privacy First',
      description: 'All files automatically deleted after 24 hours. Zero data retention.',
      color: 'text-green-400'
    },
    {
      icon: Globe,
      title: 'Community Driven',
      description: 'Join thousands of users fighting against AI-generated misinformation',
      color: 'text-purple-400'
    }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentFeature((prev) => (prev + 1) % features.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [features.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Primary gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-purple-800/40 to-indigo-900/30" />
        
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"
        />
        
        {/* Enhanced floating particles */}
        {[...Array(30)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute rounded-full"
            style={{
              width: Math.random() * 6 + 2 + 'px',
              height: Math.random() * 6 + 2 + 'px',
              background: `linear-gradient(45deg, ${
                ['#3b82f6', '#8b5cf6', '#06b6d4', '#10b981', '#f59e0b'][Math.floor(Math.random() * 5)]
              }, ${
                ['#6366f1', '#a855f7', '#0891b2', '#059669', '#d97706'][Math.floor(Math.random() * 5)]
              })`,
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              x: [0, Math.random() * 200 - 100],
              y: [0, Math.random() * 200 - 100],
              opacity: [0.3, 1, 0.3],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              repeatType: "reverse",
              ease: "easeInOut",
            }}
          />
        ))}
        
        {/* Grid pattern overlay */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute inset-0" style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)`,
            backgroundSize: '50px 50px'
          }} />
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto text-center">
          {/* Logo Animation */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, type: "spring", bounce: 0.3 }}
            className="mb-8"
          >
            <div className="relative inline-block">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-blue-400/30"
                style={{ width: '120px', height: '120px' }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 rounded-full border border-purple-400/20"
              />
              <div className="relative z-10 w-24 h-24 mx-auto bg-gradient-to-br from-blue-500 to-purple-500 rounded-full flex items-center justify-center shadow-2xl border-2 border-white/20">
                <div className="flex items-center justify-center w-full h-full">
                  <Eye className="h-11 w-11 text-white drop-shadow-lg" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Welcome Text */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-12"
          >
            <h1 className="text-6xl md:text-8xl font-bold mb-6 drop-shadow-2xl">
              <span className="bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 bg-clip-text text-transparent animate-pulse">
                TrueLens
              </span>
            </h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex items-center justify-center mb-6"
            >
              <Sparkles className="h-6 w-6 text-yellow-400 mr-2 animate-spin" />
              <p className="text-2xl md:text-3xl text-white font-light drop-shadow-lg">
                Welcome to the Future of Truth Detection
              </p>
              <Sparkles className="h-6 w-6 text-yellow-400 ml-2 animate-spin" />
            </motion.div>
            
            <p className="text-lg text-gray-100 max-w-2xl mx-auto leading-relaxed drop-shadow-md">
              Harness the power of advanced AI to detect deepfakes, manipulated media, 
              and protect yourself from digital deception. Join our community in the fight for digital authenticity.
            </p>
          </motion.div>

          {/* Rotating Features */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mb-12"
          >
            <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-8 max-w-md mx-auto shadow-2xl">
              <motion.div
                key={currentFeature}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.5 }}
                className="text-center"
              >
                {React.createElement(features[currentFeature].icon, {
                  className: `h-12 w-12 mx-auto mb-4 ${features[currentFeature].color} drop-shadow-lg`
                })}
                <h3 className="text-xl font-semibold text-white mb-2 drop-shadow-md">
                  {features[currentFeature].title}
                </h3>
                <p className="text-gray-200 text-sm drop-shadow-sm">
                  {features[currentFeature].description}
                </p>
              </motion.div>
              
              {/* Feature indicators */}
              <div className="flex justify-center mt-6 space-x-2">
                {features.map((_, index) => (
                  <div
                    key={index}
                    className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                      index === currentFeature ? 'bg-primary-500' : 'bg-gray-600'
                    }`}
                  />
                ))}
              </div>
            </div>
          </motion.div>

          {/* Get Started Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="mb-8"
          >
            <Link
              to="/developer-intro"
              className="group relative inline-flex items-center justify-center px-12 py-4 text-xl font-semibold text-white transition-all duration-300 ease-out rounded-full bg-gradient-to-r from-blue-600 via-purple-600 to-cyan-600 hover:from-blue-500 hover:via-purple-500 hover:to-cyan-500 shadow-2xl hover:shadow-blue-500/25 transform hover:scale-110 border border-white/20"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-blue-400 via-purple-400 to-cyan-400 rounded-full blur opacity-40 group-hover:opacity-70 transition-opacity duration-300 animate-pulse"></span>
              <span className="relative flex items-center drop-shadow-lg">
                Get Started
                <ArrowRight className="ml-2 h-6 w-6 transform group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </Link>
          </motion.div>

          {/* Trust Indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.5 }}
            className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-8 text-sm"
          >
            <div className="flex items-center backdrop-blur-sm bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <CheckCircle className="h-4 w-4 text-green-400 mr-2 drop-shadow-sm" />
              <span className="text-white font-medium">98.5% Accuracy Rate</span>
            </div>
            <div className="flex items-center backdrop-blur-sm bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <Shield className="h-4 w-4 text-blue-400 mr-2 drop-shadow-sm" />
              <span className="text-white font-medium">Privacy Protected</span>
            </div>
            <div className="flex items-center backdrop-blur-sm bg-white/5 px-4 py-2 rounded-full border border-white/10">
              <Zap className="h-4 w-4 text-yellow-400 mr-2 drop-shadow-sm" />
              <span className="text-white font-medium">Instant Results</span>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900/80 to-transparent" />
    </div>
  );
};

export default WelcomePage;
