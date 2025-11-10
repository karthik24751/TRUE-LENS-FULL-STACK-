import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Eye, 
  Twitter, 
  Github, 
  Linkedin, 
  Mail,
  Shield,
  Heart
} from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const socialLinks = [
    { icon: Twitter, href: '#', label: 'Twitter' },
    { icon: Github, href: '#', label: 'GitHub' },
    { icon: Linkedin, href: '#', label: 'LinkedIn' },
    { icon: Mail, href: 'mailto:contact@truelens.ai', label: 'Email' },
  ];

  const footerLinks = {
    Product: [
      { name: 'AI Detector', href: '/detector' },
      { name: 'Awareness Hub', href: '/awareness' },
      { name: 'Community', href: '/community' },
      { name: 'Reports', href: '/report' },
    ],
    Resources: [
      { name: 'Documentation', href: '#' },
      { name: 'API Reference', href: '#' },
      { name: 'Blog', href: '#' },
      { name: 'Help Center', href: '#' },
    ],
    Company: [
      { name: 'About Us', href: '#' },
      { name: 'Privacy Policy', href: '#' },
      { name: 'Terms of Service', href: '#' },
      { name: 'Contact', href: '#' },
    ],
    Security: [
      { name: 'Security Overview', href: '#' },
      { name: 'Report Vulnerability', href: '#' },
      { name: 'Bug Bounty', href: '#' },
      { name: 'Compliance', href: '#' },
    ],
  };

  return (
    <footer className="glass-card border-t border-white/10 mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-6 gap-8">
          {/* Brand Section */}
          <div className="lg:col-span-2">
            <Link to="/" className="flex items-center space-x-2 mb-4">
              <div className="relative">
                <Eye className="h-8 w-8 text-primary-400" />
                <div className="absolute inset-0 animate-pulse">
                  <Eye className="h-8 w-8 text-accent-400 opacity-50" />
                </div>
              </div>
              <span className="text-xl font-bold gradient-text">TrueLens</span>
            </Link>
            
            <p className="text-gray-400 mb-6 max-w-sm">
              The AI Reality Detector & Awareness System. Empowering users to see the truth beyond AI-generated content.
            </p>
            
            <div className="flex items-center space-x-1 text-sm text-gray-400 mb-4">
              <Shield className="h-4 w-4 text-green-400" />
              <span>Trusted by 100,000+ users worldwide</span>
            </div>
            
            {/* Social Links */}
            <div className="flex space-x-4">
              {socialLinks.map((social) => (
                <motion.a
                  key={social.label}
                  href={social.href}
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.9 }}
                  className="p-2 text-gray-400 hover:text-white transition-colors duration-200 glass-card border border-white/10 rounded-lg"
                  aria-label={social.label}
                >
                  <social.icon className="h-5 w-5" />
                </motion.a>
              ))}
            </div>
          </div>

          {/* Footer Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category}>
              <h3 className="text-white font-semibold mb-4">{category}</h3>
              <ul className="space-y-2">
                {links.map((link) => (
                  <li key={link.name}>
                    <Link
                      to={link.href}
                      className="text-gray-400 hover:text-white transition-colors duration-200 text-sm"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom Section */}
        <div className="border-t border-white/10 mt-8 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <div className="flex items-center space-x-1 text-sm text-gray-400 mb-4 md:mb-0">
              <span>© {currentYear} TrueLens. Made with</span>
              <Heart className="h-4 w-4 text-red-400 fill-current" />
              <span>for digital safety.</span>
            </div>
            
            <div className="flex items-center space-x-6 text-sm text-gray-400">
              <Link 
                to="#" 
                className="hover:text-white transition-colors duration-200"
              >
                Privacy Policy
              </Link>
              <Link 
                to="#" 
                className="hover:text-white transition-colors duration-200"
              >
                Terms of Service
              </Link>
              <Link 
                to="#" 
                className="hover:text-white transition-colors duration-200"
              >
                Cookie Policy
              </Link>
            </div>
          </div>
          
          {/* Security Notice */}
          <div className="mt-6 p-4 glass-card border border-green-500/20 rounded-lg">
            <div className="flex items-center space-x-2 text-green-400 text-sm">
              <Shield className="h-4 w-4" />
              <span className="font-medium">Security Notice:</span>
            </div>
            <p className="text-gray-400 text-sm mt-1">
              All uploaded files are automatically deleted after 24 hours. We never store or share your personal data.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
