import React, { useState } from 'react';
import { BarChart3 } from 'lucide-react';
import toast from 'react-hot-toast';
import FileUpload from '../components/FileUpload';
import axios from 'axios';

function AnalyzeResume() {
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');
  const [loading, setLoading] = useState(false);
  const [analysis, setAnalysis] = useState(null);

  const handleFileContent = (content, name) => {
    setResumeText(content);
    setFileName(name);
  };

  const handleClearFile = () => {
    setResumeText('');
    setFileName('');
  };

  const handleAnalyze = async () => {
    if (!resumeText) {
      toast.error('Please provide your resume');
      return;
    }

    setLoading(true);
    setAnalysis(null);

    try {
      const response = await axios.post('/api/analyze-resume', {
        resume: resumeText,
      });

      if (response.data.success) {
        setAnalysis(response.data.analysis);
        toast.success('Resume analyzed successfully!');
        setTimeout(() => {
          document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        throw new Error(response.data.error || 'Failed to analyze resume');
      }
    } catch (error) {
      console.error('Analysis error:', error);
      toast.error(error.response?.data?.error || error.message || 'Failed to analyze resume');
    } finally {
      setLoading(false);
    }
  };

  const getScoreColor = (score) => {
    const numScore = parseInt(score);
    if (numScore >= 80) return 'text-green-600';
    if (numScore >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          <BarChart3 className="inline-block w-10 h-10 text-indigo-600 mb-2" />
          {' '}Analyze Your Resume
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Get detailed feedback on your resume's strengths, weaknesses, and ATS compatibility.
          No job description needed.
        </p>
      </div>

      {/* Input Section */}
      <div className="card">
        <h2 className="text-2xl font-semibold text-gray-800 mb-4">
          📄 Upload Your Resume
        </h2>
        
        <FileUpload
          onFileContent={handleFileContent}
          currentFileName={fileName}
          onClear={handleClearFile}
        />

        <div className="mt-4">
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Or paste your resume text
          </label>
          <textarea
            value={resumeText}
            onChange={(e) => setResumeText(e.target.value)}
            className="textarea-field h-96"
            placeholder="Paste your resume here..."
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="text-center">
        <button
          onClick={handleAnalyze}
          disabled={loading || !resumeText}
          className="btn-primary inline-flex items-center space-x-2"
        >
          {loading ? (
            <>
              <div className="spinner w-5 h-5 border-2"></div>
              <span>Analyzing Resume...</span>
            </>
          ) : (
            <>
              <BarChart3 className="w-5 h-5" />
              <span>Analyze Resume</span>
            </>
          )}
        </button>
      </div>

      {/* Results Section */}
      {analysis && (
        <div id="results" className="space-y-6 fade-in">
          {/* Scores */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card text-center bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                Overall Score
              </h3>
              <div className={`text-6xl font-bold mb-2 ${getScoreColor(analysis.overall_score)}`}>
                {analysis.overall_score}
              </div>
              <p className="text-gray-600">Out of 100</p>
            </div>

            <div className="card text-center bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <h3 className="text-lg font-semibold text-gray-800 mb-2">
                ATS Compatibility
              </h3>
              <div className={`text-6xl font-bold mb-2 ${getScoreColor(analysis.ats_score)}`}>
                {analysis.ats_score}
              </div>
              <p className="text-gray-600">Applicant Tracking System</p>
            </div>
          </div>

          {/* Strengths */}
          <div className="card">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <span className="text-2xl mr-2">✅</span>
              Strengths
            </h3>
            <ul className="space-y-3">
              {analysis.strengths.map((strength, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-green-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">{strength}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses */}
          <div className="card">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <span className="text-2xl mr-2">⚠️</span>
              Areas for Improvement
            </h3>
            <ul className="space-y-3">
              {analysis.weaknesses.map((weakness, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-yellow-600 font-bold mt-1">•</span>
                  <span className="text-gray-700">{weakness}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Suggestions */}
          <div className="card bg-indigo-50 border border-indigo-200">
            <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
              <span className="text-2xl mr-2">💡</span>
              Recommendations
            </h3>
            <ul className="space-y-3">
              {analysis.suggestions.map((suggestion, index) => (
                <li key={index} className="flex items-start space-x-3">
                  <span className="text-indigo-600 font-bold mt-1">{index + 1}.</span>
                  <span className="text-gray-700">{suggestion}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Formatting Issues */}
          {analysis.formatting_issues && analysis.formatting_issues.length > 0 && (
            <div className="card border border-red-200 bg-red-50">
              <h3 className="text-xl font-semibold text-gray-800 mb-4 flex items-center">
                <span className="text-2xl mr-2">🔧</span>
                Formatting Issues
              </h3>
              <ul className="space-y-2">
                {analysis.formatting_issues.map((issue, index) => (
                  <li key={index} className="flex items-start space-x-3">
                    <span className="text-red-600 font-bold mt-1">•</span>
                    <span className="text-gray-700">{issue}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Next Steps */}
          <div className="card bg-gradient-to-r from-indigo-500 to-purple-600 text-white">
            <h3 className="text-xl font-semibold mb-4">🚀 Next Steps</h3>
            <p className="mb-4">
              Ready to tailor your resume for a specific job? Use our Tailor Resume
              feature to create a customized version that matches any job description.
            </p>
            <a
              href="/tailor"
              className="inline-block bg-white text-indigo-600 hover:bg-gray-100 font-semibold px-6 py-3 rounded-lg transition-all"
            >
              Tailor My Resume
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default AnalyzeResume;
