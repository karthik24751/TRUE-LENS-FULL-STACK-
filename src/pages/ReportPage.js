import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Download, 
  Share2, 
  CheckCircle, 
  AlertTriangle, 
  XCircle,
  FileText,
  Calendar,
  Hash,
  Eye,
  Shield,
  ExternalLink,
  Copy,
  QrCode,
  Printer
} from 'lucide-react';
import axios from 'axios';
import toast from 'react-hot-toast';

const ReportPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [report, setReport] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [loading, setLoading] = useState(true);
  const [verificationUrl, setVerificationUrl] = useState('');

  useEffect(() => {
    if (id) {
      fetchReport();
    } else {
      fetchUserReports();
    }
  }, [id]);

  const fetchReport = async () => {
    try {
      setLoading(true);
      
      // If ID is provided, fetch specific report
      if (id) {
        const reportResponse = await axios.get(`/reports/verify/${id}`);
        if (reportResponse.data.valid) {
          setReport(reportResponse.data);
          
          // Fetch analysis details
          const analysisResponse = await axios.get(`/detect/result/${reportResponse.data.analysis_id}`);
          setAnalysis(analysisResponse.data);
          
          setVerificationUrl(`${window.location.origin}/reports/verify/${id}`);
        } else {
          toast.error('Report not found or invalid');
          navigate('/');
        }
      }
    } catch (error) {
      console.error('Failed to fetch report:', error);
      toast.error('Failed to load report');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  const fetchUserReports = async () => {
    try {
      setLoading(true);
      const response = await axios.get('/reports/list');
      setReport({ userReports: response.data });
    } catch (error) {
      console.error('Failed to fetch user reports:', error);
      toast.error('Failed to load reports');
    } finally {
      setLoading(false);
    }
  };

  const downloadReport = async (reportHash) => {
    try {
      const response = await axios.get(`/reports/download/${reportHash}`, {
        responseType: 'blob'
      });
      
      const url = window.URL.createObjectURL(new Blob([response.data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `truelens_report_${reportHash.substring(0, 8)}.pdf`);
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.URL.revokeObjectURL(url);
      
      toast.success('Report downloaded successfully');
    } catch (error) {
      console.error('Download failed:', error);
      toast.error('Failed to download report');
    }
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);
    toast.success('Copied to clipboard');
  };

  const shareReport = () => {
    if (navigator.share) {
      navigator.share({
        title: 'TrueLens AI Detection Report',
        text: 'Check out this AI content detection report from TrueLens',
        url: verificationUrl
      });
    } else {
      copyToClipboard(verificationUrl);
    }
  };

  const getVerdictColor = (verdict) => {
    switch (verdict) {
      case 'real': return 'text-green-400';
      case 'possibly_ai': return 'text-yellow-400';
      case 'ai_generated': return 'text-red-400';
      default: return 'text-gray-400';
    }
  };

  const getVerdictIcon = (verdict) => {
    switch (verdict) {
      case 'real': return CheckCircle;
      case 'possibly_ai': return AlertTriangle;
      case 'ai_generated': return XCircle;
      default: return Eye;
    }
  };

  const getVerdictText = (verdict) => {
    switch (verdict) {
      case 'real': return 'Authentic Content';
      case 'possibly_ai': return 'Possibly AI-Generated';
      case 'ai_generated': return 'AI-Generated Content';
      default: return 'Unknown';
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-500"></div>
      </div>
    );
  }

  // User Reports List View
  if (report?.userReports) {
    return (
      <div className="min-h-screen p-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold gradient-text mb-4">Your Reports</h1>
            <p className="text-gray-400">
              View and download your AI detection reports
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {report.userReports.map((userReport, index) => (
              <motion.div
                key={userReport.report_id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 hover:scale-105 transition-transform duration-300"
              >
                <div className="flex items-center justify-between mb-4">
                  <FileText className="h-8 w-8 text-primary-400" />
                  <span className="text-xs text-gray-400">
                    #{userReport.report_id}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2 truncate">
                  {userReport.file_name}
                </h3>

                <div className="space-y-2 mb-4">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Type:</span>
                    <span className="text-white capitalize">{userReport.media_type}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Generated:</span>
                    <span className="text-white">
                      {new Date(userReport.created_at).toLocaleDateString()}
                    </span>
                  </div>
                </div>

                <div className="flex space-x-2">
                  <button
                    onClick={() => downloadReport(userReport.hash_value)}
                    className="flex-1 glass-button text-sm"
                  >
                    <Download className="h-4 w-4 mr-1" />
                    Download
                  </button>
                  <button
                    onClick={() => navigate(`/report/${userReport.hash_value}`)}
                    className="flex-1 px-3 py-2 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-colors duration-200 text-sm flex items-center justify-center"
                  >
                    <Eye className="h-4 w-4 mr-1" />
                    View
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {report.userReports.length === 0 && (
            <div className="text-center py-12">
              <FileText className="h-16 w-16 text-gray-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-400 mb-2">
                No Reports Yet
              </h3>
              <p className="text-gray-500 mb-6">
                Start by analyzing some content to generate your first report
              </p>
              <button
                onClick={() => navigate('/detector')}
                className="glass-button"
              >
                Start Analysis
              </button>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Individual Report View
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-4xl font-bold gradient-text mb-4">
            Authenticity Report
          </h1>
          <p className="text-gray-400">
            Digital content verification certificate
          </p>
        </motion.div>

        {/* Report Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-card p-8 mb-8"
        >
          {/* Report Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-3">
              <Shield className="h-8 w-8 text-primary-400" />
              <div>
                <h2 className="text-2xl font-bold text-white">TrueLens Report</h2>
                <p className="text-gray-400">Verification ID: {report?.report_id}</p>
              </div>
            </div>
            
            <div className="text-right">
              <p className="text-gray-400 text-sm">Generated</p>
              <p className="text-white">
                {report?.generated_at ? new Date(report.generated_at).toLocaleString() : 'N/A'}
              </p>
            </div>
          </div>

          {/* File Information */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
            <div>
              <h3 className="text-lg font-semibold text-white mb-4">File Information</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-gray-400">Filename:</span>
                  <span className="text-white font-medium">{report?.file_name || 'Unknown'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Media Type:</span>
                  <span className="text-white capitalize">{report?.media_type || 'Unknown'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Analysis ID:</span>
                  <span className="text-white">#{report?.analysis_id}</span>
                </div>
              </div>
            </div>

            {analysis && (
              <div>
                <h3 className="text-lg font-semibold text-white mb-4">Detection Result</h3>
                <div className="text-center">
                  <div className="flex justify-center mb-3">
                    {React.createElement(getVerdictIcon(analysis.verdict), {
                      className: `h-12 w-12 ${getVerdictColor(analysis.verdict)}`
                    })}
                  </div>
                  <div className={`text-xl font-bold mb-2 ${getVerdictColor(analysis.verdict)}`}>
                    {getVerdictText(analysis.verdict)}
                  </div>
                  <div className="text-3xl font-bold gradient-text">
                    {analysis.confidence_score.toFixed(1)}%
                  </div>
                  <div className="text-gray-400 text-sm">Confidence</div>
                </div>
              </div>
            )}
          </div>

          {/* Verification Hash */}
          <div className="mb-8">
            <h3 className="text-lg font-semibold text-white mb-4">Verification</h3>
            <div className="glass-card p-4 border border-white/10">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-400 text-sm mb-1">Verification Hash</p>
                  <p className="text-white font-mono text-sm break-all">
                    {report?.hash_value || id}
                  </p>
                </div>
                <button
                  onClick={() => copyToClipboard(report?.hash_value || id)}
                  className="p-2 text-gray-400 hover:text-white transition-colors duration-200"
                >
                  <Copy className="h-5 w-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Actions */}
          <div className="flex flex-wrap gap-4">
            <button
              onClick={() => downloadReport(report?.hash_value || id)}
              className="glass-button flex items-center space-x-2"
            >
              <Download className="h-4 w-4" />
              <span>Download PDF</span>
            </button>

            <button
              onClick={shareReport}
              className="px-4 py-2 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-colors duration-200 flex items-center space-x-2"
            >
              <Share2 className="h-4 w-4" />
              <span>Share Report</span>
            </button>

            <button
              onClick={() => window.print()}
              className="px-4 py-2 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-colors duration-200 flex items-center space-x-2"
            >
              <Printer className="h-4 w-4" />
              <span>Print</span>
            </button>

            <button
              onClick={() => copyToClipboard(verificationUrl)}
              className="px-4 py-2 border border-white/20 rounded-lg text-white hover:bg-white/5 transition-colors duration-200 flex items-center space-x-2"
            >
              <ExternalLink className="h-4 w-4" />
              <span>Copy Link</span>
            </button>
          </div>
        </motion.div>

        {/* Technical Details */}
        {analysis && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="glass-card p-8"
          >
            <h3 className="text-xl font-semibold text-white mb-6">Technical Details</h3>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div>
                <h4 className="text-lg font-medium text-white mb-4">Analysis Information</h4>
                <div className="space-y-3">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Model Version:</span>
                    <span className="text-white">{analysis.model_version}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Processing Time:</span>
                    <span className="text-white">{analysis.processing_time?.toFixed(2)}s</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Analysis Type:</span>
                    <span className="text-white capitalize">{analysis.analysis_type}</span>
                  </div>
                </div>
              </div>

              <div>
                <h4 className="text-lg font-medium text-white mb-4">Security Notice</h4>
                <div className="glass-card p-4 border border-green-500/20">
                  <div className="flex items-start space-x-3">
                    <Shield className="h-5 w-5 text-green-400 mt-0.5" />
                    <div>
                      <p className="text-green-400 font-medium text-sm">Verified Report</p>
                      <p className="text-gray-400 text-xs mt-1">
                        This report is cryptographically signed and can be verified 
                        using the hash above. The original file was automatically 
                        deleted after analysis for privacy protection.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* QR Code for Verification */}
            <div className="mt-8 text-center">
              <h4 className="text-lg font-medium text-white mb-4">Quick Verification</h4>
              <div className="inline-block glass-card p-4">
                <QrCode className="h-24 w-24 text-primary-400 mx-auto mb-2" />
                <p className="text-gray-400 text-xs">
                  Scan to verify this report
                </p>
              </div>
            </div>
          </motion.div>
        )}

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center mt-8"
        >
          <p className="text-gray-500 text-sm">
            This report was generated by TrueLens AI Detection System. 
            For questions or support, contact{' '}
            <a href="mailto:support@truelens.ai" className="text-primary-400 hover:text-primary-300">
              support@truelens.ai
            </a>
          </p>
        </motion.div>
      </div>
    </div>
  );
};

export default ReportPage;
