import React, { useState } from 'react';
import { Download, Copy, Sparkles, Check } from 'lucide-react';
import toast from 'react-hot-toast';
import FileUpload from '../components/FileUpload';
import axios from 'axios';

function TailorResume() {
  const [resumeText, setResumeText] = useState('');
  const [fileName, setFileName] = useState('');
  const [jobDescription, setJobDescription] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState(null);
  const [copied, setCopied] = useState(false);

  const handleFileContent = (content, name) => {
    setResumeText(content);
    setFileName(name);
  };

  const handleClearFile = () => {
    setResumeText('');
    setFileName('');
  };

  const handleTailorResume = async () => {
    if (!resumeText || !jobDescription) {
      toast.error('Please provide both resume and job description');
      return;
    }

    setLoading(true);
    setResult(null);

    try {
      const response = await axios.post('/api/tailor-resume', {
        resume: resumeText,
        jobDescription: jobDescription,
      });

      if (response.data.success) {
        setResult(response.data.data);
        toast.success('Resume tailored successfully!');
        // Scroll to results
        setTimeout(() => {
          document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
        }, 100);
      } else {
        throw new Error(response.data.error || 'Failed to tailor resume');
      }
    } catch (error) {
      console.error('Tailor error:', error);
      toast.error(error.response?.data?.error || error.message || 'Failed to tailor resume');
    } finally {
      setLoading(false);
    }
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(result.tailored_resume);
    setCopied(true);
    toast.success('Resume copied to clipboard!');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownload = () => {
    const blob = new Blob([result.tailored_resume], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'tailored_resume.txt';
    a.click();
    URL.revokeObjectURL(url);
    toast.success('Resume downloaded!');
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8">
      {/* Header */}
      <div className="text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-3">
          <Sparkles className="inline-block w-10 h-10 text-indigo-600 mb-2" />
          {' '}Tailor Your Resume
        </h1>
        <p className="text-gray-600 max-w-2xl mx-auto">
          Upload your resume and paste the job description. Our AI will create a
          customized version that highlights your relevant experience and skills.
        </p>
      </div>

      {/* Input Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Resume Input */}
        <div className="card">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            📄 Your Resume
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
              className="textarea-field h-64"
              placeholder="Paste your resume here..."
            />
          </div>
        </div>

        {/* Job Description Input */}
        <div className="card">
          <h2 className="text-2xl font-semibold text-gray-800 mb-4">
            💼 Job Description
          </h2>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Paste the complete job description
          </label>
          <textarea
            value={jobDescription}
            onChange={(e) => setJobDescription(e.target.value)}
            className="textarea-field h-96"
            placeholder="Paste the job description here...

Include:
- Job title and requirements
- Required skills and qualifications
- Responsibilities
- Preferred qualifications"
          />
        </div>
      </div>

      {/* Action Button */}
      <div className="text-center">
        <button
          onClick={handleTailorResume}
          disabled={loading || !resumeText || !jobDescription}
          className="btn-primary inline-flex items-center space-x-2"
        >
          {loading ? (
            <>
              <div className="spinner w-5 h-5 border-2"></div>
              <span>Tailoring Resume...</span>
            </>
          ) : (
            <>
              <Sparkles className="w-5 h-5" />
              <span>Tailor My Resume</span>
            </>
          )}
        </button>
        <p className="text-sm text-gray-500 mt-3">
          AI will analyze and optimize each section to match the job requirements
        </p>
      </div>

      {/* Results Section */}
      {result && (
        <div id="results" className="space-y-6 fade-in">
          {/* Tailored Resume */}
          <div className="card">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-semibold text-gray-800">
                🎯 Your Tailored Resume
              </h2>
              <div className="flex space-x-2">
                <button
                  onClick={handleCopy}
                  className="flex items-center space-x-2 bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-semibold transition-all"
                >
                  {copied ? (
                    <>
                      <Check className="w-4 h-4" />
                      <span>Copied!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
                <button
                  onClick={handleDownload}
                  className="flex items-center space-x-2 bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-semibold transition-all"
                >
                  <Download className="w-4 h-4" />
                  <span>Download</span>
                </button>
              </div>
            </div>
            <div className="resume-output">{result.tailored_resume}</div>
          </div>

          {/* Analysis */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* Match Score */}
            <div className="card bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">
                Match Score
              </h3>
              <div className="text-5xl font-bold text-green-600 mb-2">
                {result.match_score}
              </div>
              <p className="text-gray-600">{result.summary}</p>
            </div>

            {/* Keywords Added */}
            <div className="card">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                🔑 Keywords Added
              </h3>
              <div className="flex flex-wrap gap-2">
                {result.keywords_added.map((keyword, index) => (
                  <span key={index} className="badge badge-blue">
                    {keyword}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Changes Made */}
          <div className="card">
            <h3 className="text-xl font-semibold text-gray-800 mb-4">
              ✏️ Changes Made
            </h3>
            <div className="space-y-4">
              {result.changes.map((change, index) => (
                <div
                  key={index}
                  className="bg-gray-50 p-4 rounded-lg border border-gray-200"
                >
                  <h4 className="font-semibold text-indigo-700 mb-1">
                    {change.section}
                  </h4>
                  <p className="text-gray-700 text-sm mb-2">
                    {change.modification}
                  </p>
                  <p className="text-gray-600 text-sm italic">
                    <strong>Impact:</strong> {change.impact}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* ATS Tips */}
          {result.ats_tips && result.ats_tips.length > 0 && (
            <div className="card bg-blue-50 border border-blue-200">
              <h3 className="text-xl font-semibold text-gray-800 mb-4">
                💡 ATS Optimization Tips
              </h3>
              <ul className="space-y-2">
                {result.ats_tips.map((tip, index) => (
                  <li key={index} className="flex items-start space-x-2">
                    <span className="text-blue-600 font-bold">•</span>
                    <span className="text-gray-700">{tip}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

export default TailorResume;
