import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, BarChart3, Zap, Target, Shield, TrendingUp } from 'lucide-react';

function Home() {
  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="text-center py-12">
        <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6">
          Transform Your Resume with
          <span className="text-indigo-600"> AI Power</span>
        </h1>
        <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
          Get your resume past ATS systems and into the hands of hiring managers.
          Our AI tailors your resume to perfectly match any job description.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/tailor"
            className="btn-primary inline-flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-5 h-5" />
            <span>Tailor My Resume</span>
          </Link>
          <Link
            to="/analyze"
            className="btn-secondary inline-flex items-center justify-center space-x-2"
          >
            <BarChart3 className="w-5 h-5" />
            <span>Analyze Resume</span>
          </Link>
        </div>
      </section>

      {/* Features */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="card text-center">
          <div className="bg-indigo-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Zap className="w-8 h-8 text-indigo-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            AI-Powered Optimization
          </h3>
          <p className="text-gray-600">
            Claude AI analyzes job descriptions and tailors your resume with
            relevant keywords and phrasing to maximize ATS compatibility.
          </p>
        </div>

        <div className="card text-center">
          <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Target className="w-8 h-8 text-green-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            Job-Specific Targeting
          </h3>
          <p className="text-gray-600">
            Each resume is customized to highlight the most relevant experience
            and skills for the specific position you're applying to.
          </p>
        </div>

        <div className="card text-center">
          <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Shield className="w-8 h-8 text-purple-600" />
          </div>
          <h3 className="text-xl font-bold text-gray-800 mb-2">
            Truth Preservation
          </h3>
          <p className="text-gray-600">
            We never fabricate experience or skills. Your resume is enhanced
            while maintaining complete honesty and accuracy.
          </p>
        </div>
      </section>

      {/* How It Works */}
      <section className="bg-white rounded-2xl shadow-xl p-8 md:p-12">
        <h2 className="text-3xl font-bold text-gray-800 text-center mb-12">
          How It Works
        </h2>
        <div className="space-y-8">
          <div className="flex items-start space-x-4">
            <div className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
              1
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                Upload Your Resume
              </h3>
              <p className="text-gray-600">
                Upload your current resume in PDF, DOCX, or TXT format, or paste
                the text directly.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
              2
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                Paste Job Description
              </h3>
              <p className="text-gray-600">
                Copy and paste the complete job description for the position
                you're targeting.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
              3
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                AI Analysis & Tailoring
              </h3>
              <p className="text-gray-600">
                Our AI analyzes both documents and creates a customized version
                that highlights your relevant experience.
              </p>
            </div>
          </div>

          <div className="flex items-start space-x-4">
            <div className="bg-indigo-600 text-white w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0">
              4
            </div>
            <div>
              <h3 className="text-lg font-bold text-gray-800 mb-1">
                Download & Apply
              </h3>
              <p className="text-gray-600">
                Get your tailored resume with detailed insights on what changed
                and why. Download and start applying!
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
        <div>
          <div className="flex items-center justify-center mb-2">
            <TrendingUp className="w-12 h-12 text-indigo-600" />
          </div>
          <div className="text-4xl font-bold text-gray-800">75%</div>
          <p className="text-gray-600 mt-2">Increase in Interview Rate</p>
        </div>

        <div>
          <div className="flex items-center justify-center mb-2">
            <Target className="w-12 h-12 text-green-600" />
          </div>
          <div className="text-4xl font-bold text-gray-800">90%+</div>
          <p className="text-gray-600 mt-2">ATS Compatibility Score</p>
        </div>

        <div>
          <div className="flex items-center justify-center mb-2">
            <Sparkles className="w-12 h-12 text-purple-600" />
          </div>
          <div className="text-4xl font-bold text-gray-800">10k+</div>
          <p className="text-gray-600 mt-2">Resumes Tailored</p>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-2xl shadow-2xl p-12 text-center text-white">
        <h2 className="text-3xl md:text-4xl font-bold mb-4">
          Ready to Land Your Dream Job?
        </h2>
        <p className="text-xl mb-8 opacity-90">
          Start tailoring your resume today and stand out from the competition.
        </p>
        <Link
          to="/tailor"
          className="inline-block bg-white text-indigo-600 hover:bg-gray-100 font-bold py-4 px-8 rounded-lg shadow-lg transform transition-all duration-200 hover:scale-105"
        >
          Get Started Free
        </Link>
      </section>
    </div>
  );
}

export default Home;
