import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Shield, ShieldCheck, Link, Hash, Clock, CheckCircle, 
  AlertTriangle, Zap, Eye, Lock, Unlock, Copy, Download,
  X, Upload, Sparkles, Waves, RotateCcw, ChevronRight,
  Database, Globe, Cpu, Award, Star
} from 'lucide-react';

const TruthChainModule = ({ isActive, onClose }) => {
  const [uploadedFile, setUploadedFile] = useState(null);
  const [isVerifying, setIsVerifying] = useState(false);
  const [verificationProgress, setVerificationProgress] = useState(0);
  const [blockchainResult, setBlockchainResult] = useState(null);
  const [truthLedger, setTruthLedger] = useState([]);
  const [hashAnimation, setHashAnimation] = useState(false);
  const [rippleEffect, setRippleEffect] = useState(false);

  // Generate mock blockchain hash
  const generateHash = () => {
    return Array.from({ length: 64 }, () => 
      Math.floor(Math.random() * 16).toString(16)
    ).join('');
  };

  // Simulate blockchain verification
  const verifyOnBlockchain = async (file) => {
    setIsVerifying(true);
    setVerificationProgress(0);
    setHashAnimation(true);

    // Simulate verification steps
    const steps = [
      'Generating content hash...',
      'Connecting to Truth Chain network...',
      'Searching blockchain ledger...',
      'Validating timestamp integrity...',
      'Cross-referencing verification nodes...',
      'Finalizing authenticity proof...'
    ];

    for (let i = 0; i < steps.length; i++) {
      await new Promise(resolve => setTimeout(resolve, 800));
      setVerificationProgress(((i + 1) / steps.length) * 100);
    }

    const contentHash = generateHash();
    const blockHash = generateHash();
    const timestamp = new Date();
    const isVerified = Math.random() > 0.3; // 70% chance of being verified

    const result = {
      isVerified,
      contentHash,
      blockHash,
      timestamp,
      blockNumber: Math.floor(Math.random() * 1000000) + 500000,
      confirmations: Math.floor(Math.random() * 50) + 10,
      gasUsed: (Math.random() * 0.01 + 0.005).toFixed(6),
      verificationNodes: Math.floor(Math.random() * 20) + 15,
      trustScore: isVerified ? Math.random() * 20 + 80 : Math.random() * 40 + 20
    };

    setBlockchainResult(result);
    
    // Add to truth ledger
    const ledgerEntry = {
      id: Date.now(),
      fileName: file.name,
      hash: contentHash.substring(0, 16) + '...',
      timestamp: timestamp.toLocaleString(),
      status: isVerified ? 'Verified' : 'Unverified',
      trustScore: result.trustScore
    };
    
    setTruthLedger(prev => [ledgerEntry, ...prev.slice(0, 4)]);
    
    if (isVerified) {
      setRippleEffect(true);
      setTimeout(() => setRippleEffect(false), 2000);
    }
    
    setIsVerifying(false);
    setHashAnimation(false);
  };

  const handleFileUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setUploadedFile(file);
      setBlockchainResult(null);
      verifyOnBlockchain(file);
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
  };

  const resetVerification = () => {
    setUploadedFile(null);
    setBlockchainResult(null);
    setVerificationProgress(0);
    setIsVerifying(false);
    setHashAnimation(false);
    setRippleEffect(false);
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
        className="bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900 rounded-3xl p-8 max-w-6xl w-full mx-auto shadow-2xl border border-emerald-500/30 relative overflow-hidden"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Animated Background */}
        <div className="absolute inset-0">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 180, 360] 
            }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="absolute top-10 right-10 w-32 h-32 bg-gradient-to-r from-emerald-500/20 to-teal-500/20 rounded-full blur-xl"
          />
          
          {/* Blockchain Network Visualization */}
          <svg className="absolute inset-0 w-full h-full opacity-10">
            {[...Array(12)].map((_, i) => (
              <motion.circle
                key={i}
                cx={`${20 + (i % 4) * 25}%`}
                cy={`${20 + Math.floor(i / 4) * 25}%`}
                r="3"
                fill="#10b981"
                initial={{ opacity: 0.3 }}
                animate={{ opacity: [0.3, 0.8, 0.3] }}
                transition={{ 
                  duration: 2, 
                  repeat: Infinity, 
                  delay: i * 0.2 
                }}
              />
            ))}
            {[...Array(8)].map((_, i) => (
              <motion.line
                key={`line-${i}`}
                x1={`${20 + (i % 4) * 25}%`}
                y1={`${20 + Math.floor(i / 4) * 25}%`}
                x2={`${20 + ((i + 1) % 4) * 25}%`}
                y2={`${20 + Math.floor((i + 1) / 4) * 25}%`}
                stroke="#10b981"
                strokeWidth="1"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: [0, 1, 0] }}
                transition={{ 
                  duration: 3, 
                  repeat: Infinity, 
                  delay: i * 0.3 
                }}
              />
            ))}
          </svg>
        </div>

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
                scale: rippleEffect ? [1, 1.3, 1] : 1
              }}
              transition={{ 
                rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                scale: { duration: 0.6 }
              }}
              className="w-20 h-20 mx-auto mb-4 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-2xl flex items-center justify-center shadow-2xl shadow-emerald-500/50 relative"
            >
              <Shield className="h-10 w-10 text-white" />
              
              {/* Ripple Effect */}
              {rippleEffect && (
                <motion.div
                  initial={{ scale: 1, opacity: 1 }}
                  animate={{ scale: 3, opacity: 0 }}
                  transition={{ duration: 2 }}
                  className="absolute inset-0 border-4 border-emerald-400 rounded-2xl"
                />
              )}
            </motion.div>
            
            <h2 className="text-4xl font-bold text-white mb-2">
              Truth Chain Verification
            </h2>
            <p className="text-emerald-300 text-lg">
              Blockchain-powered authenticity ledger with immutable timestamps
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Upload & Verification Section */}
            <motion.div
              initial={{ x: -50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.3 }}
              className="space-y-6"
            >
              {/* File Upload */}
              <div className="backdrop-blur-xl bg-white/10 border border-emerald-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                  <Upload className="h-6 w-6 mr-2 text-emerald-400" />
                  Upload for Verification
                </h3>
                
                <input
                  type="file"
                  accept="image/*,video/*,audio/*"
                  onChange={handleFileUpload}
                  className="hidden"
                  id="blockchain-upload"
                />
                
                <motion.label
                  htmlFor="blockchain-upload"
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className="block border-2 border-dashed border-emerald-500/50 rounded-xl p-6 text-center cursor-pointer hover:border-emerald-400 transition-colors duration-300 bg-gradient-to-br from-emerald-500/5 to-teal-500/5"
                >
                  <motion.div
                    animate={{ y: [-3, 3, -3] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="w-12 h-12 mx-auto mb-3 bg-gradient-to-br from-emerald-500 to-teal-600 rounded-xl flex items-center justify-center"
                  >
                    <Database className="h-6 w-6 text-white" />
                  </motion.div>
                  
                  <p className="text-white font-medium mb-1">
                    Verify on Blockchain
                  </p>
                  <p className="text-gray-400 text-sm">
                    Check authenticity against Truth Ledger
                  </p>
                </motion.label>
              </div>

              {/* Verification Progress */}
              {isVerifying && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="backdrop-blur-xl bg-white/10 border border-emerald-500/30 rounded-2xl p-6"
                >
                  <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                    <motion.div
                      animate={{ rotate: 360 }}
                      transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    >
                      <Zap className="h-6 w-6 mr-2 text-emerald-400" />
                    </motion.div>
                    Blockchain Verification
                  </h3>
                  
                  <div className="space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-400">Progress</span>
                      <span className="text-emerald-400">{verificationProgress.toFixed(0)}%</span>
                    </div>
                    
                    <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                      <motion.div
                        className="h-full bg-gradient-to-r from-emerald-500 to-teal-600 relative"
                        style={{ width: `${verificationProgress}%` }}
                        transition={{ duration: 0.1 }}
                      >
                        <motion.div
                          animate={{ x: [-20, 100, -20] }}
                          transition={{ duration: 1.5, repeat: Infinity }}
                          className="absolute inset-0 bg-white/30 w-6 skew-x-12"
                        />
                      </motion.div>
                    </div>
                    
                    <div className="text-center">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 1, repeat: Infinity }}
                        className="text-emerald-300 text-sm"
                      >
                        Connecting to Truth Chain Network...
                      </motion.div>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* Reset Button */}
              {(uploadedFile || blockchainResult) && (
                <motion.button
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={resetVerification}
                  className="w-full py-3 bg-gradient-to-r from-gray-600 to-gray-700 hover:from-gray-500 hover:to-gray-600 rounded-xl text-white font-medium transition-all duration-300 flex items-center justify-center"
                >
                  <RotateCcw className="h-5 w-5 mr-2" />
                  New Verification
                </motion.button>
              )}
            </motion.div>

            {/* Blockchain Results */}
            <motion.div
              initial={{ y: 50, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.4 }}
              className="space-y-6"
            >
              {blockchainResult && (
                <>
                  {/* Verification Status */}
                  <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className={`backdrop-blur-xl border-2 rounded-2xl p-6 ${
                      blockchainResult.isVerified 
                        ? 'border-emerald-500/50 bg-emerald-500/10' 
                        : 'border-red-500/50 bg-red-500/10'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center">
                        <motion.div
                          animate={blockchainResult.isVerified ? { 
                            scale: [1, 1.2, 1],
                            rotate: [0, 360, 0]
                          } : {}}
                          transition={{ duration: 2, repeat: Infinity }}
                        >
                          {blockchainResult.isVerified ? (
                            <ShieldCheck className="h-8 w-8 text-emerald-400 mr-3" />
                          ) : (
                            <AlertTriangle className="h-8 w-8 text-red-400 mr-3" />
                          )}
                        </motion.div>
                        <div>
                          <h3 className="text-xl font-bold text-white">
                            {blockchainResult.isVerified ? 'Verified Authentic' : 'Unverified Content'}
                          </h3>
                          <p className="text-sm text-gray-300">
                            Trust Score: {blockchainResult.trustScore.toFixed(1)}%
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Blockchain Details */}
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-gray-400">Block Number:</span>
                        <span className="text-white font-mono">#{blockchainResult.blockNumber}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Confirmations:</span>
                        <span className="text-emerald-400">{blockchainResult.confirmations}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Verification Nodes:</span>
                        <span className="text-white">{blockchainResult.verificationNodes}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-400">Gas Used:</span>
                        <span className="text-white">{blockchainResult.gasUsed} ETH</span>
                      </div>
                    </div>
                  </motion.div>

                  {/* Hash Information */}
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6"
                  >
                    <h4 className="text-lg font-semibold text-white mb-4 flex items-center">
                      <Hash className="h-5 w-5 mr-2 text-emerald-400" />
                      Cryptographic Hashes
                    </h4>
                    
                    <div className="space-y-4">
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-400 text-sm">Content Hash:</span>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => copyToClipboard(blockchainResult.contentHash)}
                            className="p-1 rounded hover:bg-white/10"
                          >
                            <Copy className="h-4 w-4 text-gray-400" />
                          </motion.button>
                        </div>
                        <div className="bg-black/30 rounded-lg p-3 font-mono text-xs text-emerald-300 break-all">
                          {blockchainResult.contentHash}
                        </div>
                      </div>
                      
                      <div>
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-gray-400 text-sm">Block Hash:</span>
                          <motion.button
                            whileHover={{ scale: 1.1 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => copyToClipboard(blockchainResult.blockHash)}
                            className="p-1 rounded hover:bg-white/10"
                          >
                            <Copy className="h-4 w-4 text-gray-400" />
                          </motion.button>
                        </div>
                        <div className="bg-black/30 rounded-lg p-3 font-mono text-xs text-cyan-300 break-all">
                          {blockchainResult.blockHash}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </>
              )}
            </motion.div>

            {/* Truth Ledger */}
            <motion.div
              initial={{ x: 50, opacity: 0 }}
              animate={{ x: 0, opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="space-y-6"
            >
              <div className="backdrop-blur-xl bg-white/10 border border-emerald-500/30 rounded-2xl p-6">
                <h3 className="text-xl font-semibold text-white mb-4 flex items-center">
                  <Database className="h-6 w-6 mr-2 text-emerald-400" />
                  Truth Ledger
                </h3>
                
                <div className="space-y-3">
                  {truthLedger.length === 0 ? (
                    <div className="text-center py-8">
                      <Globe className="h-12 w-12 text-gray-500 mx-auto mb-3" />
                      <p className="text-gray-400">No verifications yet</p>
                      <p className="text-gray-500 text-sm">Upload content to see ledger entries</p>
                    </div>
                  ) : (
                    truthLedger.map((entry, index) => (
                      <motion.div
                        key={entry.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="bg-white/5 rounded-lg p-4 border border-white/10"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <span className="text-white font-medium text-sm truncate">
                            {entry.fileName}
                          </span>
                          <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                            entry.status === 'Verified' 
                              ? 'bg-emerald-500/20 text-emerald-400' 
                              : 'bg-red-500/20 text-red-400'
                          }`}>
                            {entry.status}
                          </span>
                        </div>
                        
                        <div className="text-xs text-gray-400 space-y-1">
                          <div className="flex justify-between">
                            <span>Hash:</span>
                            <span className="font-mono">{entry.hash}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Time:</span>
                            <span>{entry.timestamp}</span>
                          </div>
                          <div className="flex justify-between">
                            <span>Trust:</span>
                            <span className="text-emerald-400">{entry.trustScore.toFixed(1)}%</span>
                          </div>
                        </div>
                      </motion.div>
                    ))
                  )}
                </div>
              </div>

              {/* Blockchain Stats */}
              <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-2xl p-6">
                <h4 className="text-lg font-semibold text-white mb-4">Network Status</h4>
                
                <div className="space-y-3">
                  {[
                    { label: 'Active Nodes', value: '2,847', icon: Globe },
                    { label: 'Block Height', value: '1,247,893', icon: Database },
                    { label: 'Network Hash Rate', value: '847.2 TH/s', icon: Cpu },
                    { label: 'Avg. Block Time', value: '2.3s', icon: Clock }
                  ].map((stat, index) => (
                    <motion.div
                      key={stat.label}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.6 + index * 0.1 }}
                      className="flex items-center justify-between"
                    >
                      <div className="flex items-center">
                        <stat.icon className="h-4 w-4 text-emerald-400 mr-2" />
                        <span className="text-gray-400 text-sm">{stat.label}:</span>
                      </div>
                      <span className="text-white font-medium text-sm">{stat.value}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

export default TruthChainModule;
