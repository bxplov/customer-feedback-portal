/**
 * Home Page - Reliance Fashion World Feedback Portal
 * 
 * Landing page with:
 * - Hero section
 * - Why feedback matters
 * - Process explanation
 * - Highlights/Features
 * - Statistics
 */

import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { MessageSquare, BarChart3, TrendingUp, Star, Users, Award } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Card, CardContent } from '../components/ui/card';
import { analyticsAPI } from '../utils/api';

const Home = () => {
  const navigate = useNavigate();
  const [stats, setStats] = useState({
    total: 0,
    avgRating: 0,
    positivePercent: 0
  });

  // Fetch statistics on load
  useEffect(() => {
    const fetchStats = async () => {
      try {
        const summary = await analyticsAPI.getSummary();
        const positivePercent = summary.total_feedback > 0
          ? Math.round((summary.sentiments.Positive / summary.total_feedback) * 100)
          : 0;
        
        setStats({
          total: summary.total_feedback,
          avgRating: summary.avg_rating || 0,
          positivePercent
        });
      } catch (error) {
        console.error('Failed to fetch stats:', error);
      }
    };

    fetchStats();
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F7F7FA] to-white">
      {/* Hero Section */}
      <section className="relative py-20 px-4 overflow-hidden" data-testid="hero-section">
        {/* Background Decoration */}
        <div className="absolute top-0 right-0 w-96 h-96 bg-[#FF7A00]/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-[#003399]/10 rounded-full blur-3xl" />
        
        <div className="max-w-6xl mx-auto relative z-10">
          <div className="text-center space-y-8">
            <h1 
              className="text-4xl sm:text-5xl lg:text-6xl font-bold text-[#222222] leading-tight"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Your Style,
              <span className="text-[#003399]"> Your Say</span>
              <span className="text-[#FF7A00]">.</span>
            </h1>
            
            <p className="text-lg sm:text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Help Reliance Fashion World improve by sharing your shopping experience. 
              Your feedback shapes the future of fashion retail.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-4">
              <Button
                onClick={() => navigate('/submit-feedback')}
                data-testid="hero-submit-feedback-button"
                size="lg"
                className="bg-[#FF7A00] hover:bg-[#e66d00] text-white px-8 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
              >
                Submit Feedback
              </Button>
              <Button
                onClick={() => navigate('/view-feedback')}
                data-testid="hero-view-reviews-button"
                size="lg"
                variant="outline"
                className="border-2 border-[#003399] text-[#003399] hover:bg-[#003399] hover:text-white px-8 py-6 text-lg rounded-full transition-all duration-300"
              >
                View Customer Reviews
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Strip */}
      <section className="py-12 bg-white shadow-sm" data-testid="stats-section">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-[#003399]/10 rounded-full flex items-center justify-center">
                  <Users className="text-[#003399]" size={32} />
                </div>
              </div>
              <p className="text-4xl font-bold text-[#003399]">{stats.total}</p>
              <p className="text-gray-600">Total Feedback</p>
            </div>

            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-[#FF7A00]/10 rounded-full flex items-center justify-center">
                  <TrendingUp className="text-[#FF7A00]" size={32} />
                </div>
              </div>
              <p className="text-4xl font-bold text-[#FF7A00]">{stats.positivePercent}%</p>
              <p className="text-gray-600">Positive</p>
            </div>

            <div className="text-center space-y-2">
              <div className="flex justify-center">
                <div className="w-16 h-16 bg-[#003399]/10 rounded-full flex items-center justify-center">
                  <Star className="text-[#003399]" size={32} />
                </div>
              </div>
              <p className="text-4xl font-bold text-[#003399]">{stats.avgRating}/5</p>
              <p className="text-gray-600">Average Rating</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Feedback Matters */}
      <section className="py-20 px-4">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 
              className="text-3xl sm:text-4xl font-bold text-[#222222] mb-4"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Why Your Feedback Matters
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Every voice counts. Your insights help us create better shopping experiences.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* How it Works Cards */}
            <Card className="border-2 hover:border-[#FF7A00] transition-all duration-300 hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#003399] text-white rounded-xl flex items-center justify-center mb-4 text-xl font-bold">
                  1
                </div>
                <h3 className="text-xl font-semibold text-[#222222] mb-2">Submit</h3>
                <p className="text-gray-600">
                  Share your shopping experience through our easy-to-use feedback form.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-[#FF7A00] transition-all duration-300 hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#003399] text-white rounded-xl flex items-center justify-center mb-4 text-xl font-bold">
                  2
                </div>
                <h3 className="text-xl font-semibold text-[#222222] mb-2">Analyzed</h3>
                <p className="text-gray-600">
                  Our AI analyzes your feedback to identify patterns and priorities.
                </p>
              </CardContent>
            </Card>

            <Card className="border-2 hover:border-[#FF7A00] transition-all duration-300 hover:shadow-lg">
              <CardContent className="pt-6">
                <div className="w-12 h-12 bg-[#003399] text-white rounded-xl flex items-center justify-center mb-4 text-xl font-bold">
                  3
                </div>
                <h3 className="text-xl font-semibold text-[#222222] mb-2">Improved</h3>
                <p className="text-gray-600">
                  We take action based on your input to enhance your experience.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Highlights Section */}
      <section className="py-20 px-4 bg-white">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="bg-gradient-to-br from-[#003399] to-[#0044bb] text-white border-0 hover:scale-105 transition-transform duration-300">
              <CardContent className="pt-6">
                <MessageSquare className="mb-4 text-[#FF7A00]" size={40} />
                <h3 className="text-xl font-bold mb-2">Fast Response</h3>
                <p className="text-white/90">
                  Get replies within 24-48 hours. We value your time and concerns.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-[#FF7A00] to-[#ff8c1a] text-white border-0 hover:scale-105 transition-transform duration-300">
              <CardContent className="pt-6">
                <BarChart3 className="mb-4" size={40} />
                <h3 className="text-xl font-bold mb-2">Smart AI Insights</h3>
                <p className="text-white/90">
                  Advanced AI analyzes feedback for better understanding and action.
                </p>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-[#003399] to-[#0044bb] text-white border-0 hover:scale-105 transition-transform duration-300">
              <CardContent className="pt-6">
                <Award className="mb-4 text-[#FF7A00]" size={40} />
                <h3 className="text-xl font-bold mb-2">Better Shopping</h3>
                <p className="text-white/90">
                  Your feedback directly improves product quality and service.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA Section */}
      <section className="py-20 px-4 bg-gradient-to-r from-[#003399] to-[#0044bb] text-white">
        <div className="max-w-4xl mx-auto text-center space-y-6">
          <h2 
            className="text-3xl sm:text-4xl font-bold"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Ready to Share Your Experience?
          </h2>
          <p className="text-lg text-white/90">
            Your feedback takes less than 2 minutes and makes a real difference.
          </p>
          <Button
            onClick={() => navigate('/submit-feedback')}
            data-testid="cta-submit-feedback-button"
            size="lg"
            className="bg-[#FF7A00] hover:bg-[#e66d00] text-white px-10 py-6 text-lg rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
          >
            Submit Your Feedback Now
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;
