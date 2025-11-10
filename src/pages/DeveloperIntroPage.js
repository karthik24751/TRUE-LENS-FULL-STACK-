import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight,
  Code,
  Smartphone,
  Globe,
  Star,
  Heart,
  Zap,
  Award,
  Coffee,
  Github,
  Linkedin,
  Mail
} from 'lucide-react';

const DeveloperIntroPage = () => {
  const [currentSkill, setCurrentSkill] = useState(0);

  const skills = [
    { icon: Smartphone, label: 'Android Development', color: 'text-green-400' },
    { icon: Globe, label: 'Full Stack Development', color: 'text-blue-400' },
    { icon: Code, label: 'React & Node.js', color: 'text-purple-400' },
    { icon: Zap, label: 'AI & Machine Learning', color: 'text-yellow-400' }
  ];

  const achievements = [
    { icon: Star, count: '10+', label: 'Projects Completed' },
    { icon: Award, count: '1+', label: 'Years Experience' },
    { icon: Heart, count: '10+', label: 'Happy Clients' },
    { icon: Coffee, count: '∞', label: 'Cups of Coffee' }
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSkill((prev) => (prev + 1) % skills.length);
    }, 2000);
    return () => clearInterval(timer);
  }, [skills.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 overflow-hidden relative">
      {/* Animated Background */}
      <div className="absolute inset-0">
        {/* Primary gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-900/30 via-purple-800/40 to-indigo-900/30" />
        
        {/* Animated gradient orbs */}
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.2, 0.5, 0.2],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-20 left-20 w-96 h-96 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.3, 0.6, 0.3],
          }}
          transition={{
            duration: 8,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 2
          }}
          className="absolute bottom-20 right-20 w-80 h-80 bg-gradient-to-r from-purple-500/20 to-pink-500/20 rounded-full blur-3xl"
        />
        
        <motion.div
          animate={{
            scale: [1, 1.4, 1],
            opacity: [0.4, 0.7, 0.4],
          }}
          transition={{
            duration: 10,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 4
          }}
          className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-gradient-to-r from-emerald-500/20 to-cyan-500/20 rounded-full blur-3xl"
        />

        {/* Floating code elements */}
        {[...Array(15)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute text-white/10 font-mono text-sm"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -20, 0],
              opacity: [0.1, 0.3, 0.1],
              rotate: [0, 5, 0],
            }}
            transition={{
              duration: Math.random() * 4 + 3,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 2,
            }}
          >
            {['</>', '{}', '()', '[]', '&&', '||', '=>', '++'][Math.floor(Math.random() * 8)]}
          </motion.div>
        ))}
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto text-center">
          
          {/* Developed By Text */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mb-6"
          >
            <p className="text-lg md:text-xl text-gray-300 font-light tracking-wider uppercase">
              Developed by
            </p>
          </motion.div>

          {/* Developer Image */}
          <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 1, type: "spring", bounce: 0.3, delay: 0.3 }}
            className="mb-8"
          >
            <div className="relative inline-block">
              {/* Rotating rings */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                className="absolute inset-0 rounded-full border-2 border-gradient-to-r from-blue-400/40 to-purple-400/40"
                style={{ width: '200px', height: '200px', left: '-25px', top: '-25px' }}
              />
              <motion.div
                animate={{ rotate: -360 }}
                transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
                className="absolute inset-2 rounded-full border border-cyan-400/30"
                style={{ width: '180px', height: '180px', left: '-15px', top: '-15px' }}
              />
              
              {/* Profile Image */}
              <div className="relative z-10 w-36 h-36 mx-auto rounded-full overflow-hidden border-4 border-white/20 shadow-2xl">
                <img 
                  src="/karthik-photo.jpeg"
                  alt="Paila Karthik"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500"
                  onError={(e) => {
                    // Fallback if image doesn't load
                    e.target.style.display = 'none';
                    e.target.nextSibling.style.display = 'flex';
                  }}
                />
                {/* Fallback avatar */}
                <div className="w-full h-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white text-4xl font-bold" style={{display: 'none'}}>
                  PK
                </div>
              </div>
              
              {/* Floating skill icons */}
              {skills.map((skill, index) => (
                <motion.div
                  key={index}
                  className={`absolute w-12 h-12 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 flex items-center justify-center ${
                    index === currentSkill ? 'scale-110 bg-white/20' : ''
                  }`}
                  style={{
                    top: `${50 + 60 * Math.cos((index * Math.PI * 2) / skills.length - Math.PI / 2)}px`,
                    left: `${50 + 60 * Math.sin((index * Math.PI * 2) / skills.length - Math.PI / 2)}px`,
                  }}
                  animate={{
                    scale: index === currentSkill ? [1, 1.2, 1] : 1,
                    rotate: [0, 360],
                  }}
                  transition={{
                    scale: { duration: 0.5 },
                    rotate: { duration: 20, repeat: Infinity, ease: "linear" }
                  }}
                >
                  <skill.icon className={`h-6 w-6 ${skill.color}`} />
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Developer Info */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="mb-8"
          >
            <h1 className="text-5xl md:text-7xl font-bold mb-4 drop-shadow-2xl">
              <span className="bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 bg-clip-text text-transparent">
                PAILA KARTHIK
              </span>
            </h1>
            
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.8 }}
              className="mb-6"
            >
              <p className="text-2xl md:text-3xl text-white font-light drop-shadow-lg mb-2">
                ANDROID/FULL STACK DEVELOPER
              </p>
              <div className="flex items-center justify-center space-x-2 text-gray-300">
                <motion.div
                  key={currentSkill}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="flex items-center space-x-2"
                >
                  {React.createElement(skills[currentSkill].icon, {
                    className: `h-5 w-5 ${skills[currentSkill].color}`
                  })}
                  <span className="text-lg">{skills[currentSkill].label}</span>
                </motion.div>
              </div>
            </motion.div>
            
            <p className="text-lg text-gray-200 max-w-3xl mx-auto leading-relaxed drop-shadow-md mb-8">
              Passionate developer crafting innovative solutions with cutting-edge technology. 
              Specializing in Android development and full-stack web applications with a focus on 
              AI-powered solutions and exceptional user experiences.
            </p>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.1 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12"
          >
            {achievements.map((achievement, index) => (
              <motion.div
                key={index}
                whileHover={{ scale: 1.05, y: -5 }}
                className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6 text-center shadow-xl"
              >
                <achievement.icon className="h-8 w-8 text-cyan-400 mx-auto mb-3" />
                <div className="text-2xl font-bold text-white mb-1">
                  {achievement.count}
                </div>
                <div className="text-gray-300 text-sm">
                  {achievement.label}
                </div>
              </motion.div>
            ))}
          </motion.div>

          {/* Social Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.4 }}
            className="flex justify-center space-x-6 mb-12"
          >
            {[
              { 
                icon: Github, 
                label: 'GitHub', 
                color: 'hover:text-gray-300',
                url: 'https://github.com/karthik24751',
                isExternal: true
              },
              { 
                icon: Linkedin, 
                label: 'LinkedIn', 
                color: 'hover:text-blue-400',
                url: 'https://www.linkedin.com/in/karthik-paila-02b16a274/',
                isExternal: true
              },
              { 
                icon: Mail, 
                label: 'Email', 
                color: 'hover:text-green-400',
                url: 'mailto:karthikcrazy915@gmail.com',
                isExternal: false
              }
            ].map((social, index) => (
              <motion.a
                key={index}
                href={social.url}
                target={social.isExternal ? "_blank" : "_self"}
                rel={social.isExternal ? "noopener noreferrer" : undefined}
                whileHover={{ scale: 1.1, y: -2 }}
                whileTap={{ scale: 0.95 }}
                className={`p-3 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-gray-400 ${social.color} transition-colors duration-300 cursor-pointer`}
                title={`Visit ${social.label}`}
              >
                <social.icon className="h-6 w-6" />
              </motion.a>
            ))}
          </motion.div>

          {/* Next Button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.7 }}
            className="mb-8"
          >
            <Link
              to="/login"
              className="group relative inline-flex items-center justify-center px-12 py-4 text-xl font-semibold text-white transition-all duration-300 ease-out rounded-full bg-gradient-to-r from-cyan-600 via-blue-600 to-purple-600 hover:from-cyan-500 hover:via-blue-500 hover:to-purple-500 shadow-2xl hover:shadow-cyan-500/25 transform hover:scale-110 border border-white/20"
            >
              <span className="absolute inset-0 w-full h-full bg-gradient-to-r from-cyan-400 via-blue-400 to-purple-400 rounded-full blur opacity-40 group-hover:opacity-70 transition-opacity duration-300 animate-pulse"></span>
              <span className="relative flex items-center drop-shadow-lg">
                Next
                <ArrowRight className="ml-3 h-6 w-6 transform group-hover:translate-x-2 transition-transform duration-300" />
              </span>
            </Link>
          </motion.div>

          {/* Footer Credit */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 2.2 }}
            className="text-center"
          >
            <p className="text-gray-400 text-sm">
              Crafted with <Heart className="inline h-4 w-4 text-red-400 mx-1" /> and lots of <Coffee className="inline h-4 w-4 text-amber-400 mx-1" />
            </p>
          </motion.div>
        </div>
      </div>

      {/* Subtle bottom gradient */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-slate-900/80 to-transparent" />
    </div>
  );
};

export default DeveloperIntroPage;
