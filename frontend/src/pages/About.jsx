/**
 * About Page
 * 
 * Information about Reliance Fashion World and the feedback portal
 */

import React from 'react';
import { Heart, Target, Users, Award } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F7F7FA] to-white py-12 px-4">
      <div className="max-w-4xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center">
          <h1 
            className="text-3xl sm:text-4xl font-bold text-[#222222] mb-4"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            About Reliance Fashion World
          </h1>
          <p className="text-lg text-gray-600">
            Where style meets satisfaction
          </p>
        </div>

        {/* Brand Story */}
        <Card>
          <CardContent className="pt-6 space-y-4">
            <h2 className="text-2xl font-bold text-[#003399] mb-4">Our Story</h2>
            <p className="text-gray-700 leading-relaxed">
              Reliance Fashion World is India's premier fashion retail destination, bringing together 
              the latest trends, quality craftsmanship, and exceptional customer service. Since our inception, 
              we've been committed to making fashion accessible and enjoyable for everyone.
            </p>
            <p className="text-gray-700 leading-relaxed">
              With stores across major cities in India and a robust online presence, we serve millions 
              of customers every year. Our diverse collection ranges from traditional ethnic wear to 
              contemporary western fashion, accessories, and lifestyle products.
            </p>
            <p className="text-gray-700 leading-relaxed">
              But beyond clothing, we're building a community. A community that values quality, appreciates 
              style, and believes in continuous improvement.
            </p>
          </CardContent>
        </Card>

        {/* Values */}
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="border-2 hover:border-[#FF7A00] transition-all duration-300">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#003399]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Heart className="text-[#003399]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#222222] mb-2">Customer First</h3>
                  <p className="text-gray-600">
                    Every decision we make starts with our customers. Your satisfaction is our success.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-[#FF7A00] transition-all duration-300">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FF7A00]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Award className="text-[#FF7A00]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#222222] mb-2">Quality Promise</h3>
                  <p className="text-gray-600">
                    We never compromise on quality. Every product is carefully curated and inspected.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-[#FF7A00] transition-all duration-300">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#003399]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Target className="text-[#003399]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#222222] mb-2">Innovation</h3>
                  <p className="text-gray-600">
                    From AI-powered feedback analysis to personalized shopping, we're always innovating.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-2 hover:border-[#FF7A00] transition-all duration-300">
            <CardContent className="pt-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-[#FF7A00]/10 rounded-lg flex items-center justify-center flex-shrink-0">
                  <Users className="text-[#FF7A00]" size={24} />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-[#222222] mb-2">Community</h3>
                  <p className="text-gray-600">
                    We're more than a store. We're a fashion community that grows together.
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Why This Portal */}
        <Card className="bg-gradient-to-r from-[#003399] to-[#0044bb] text-white">
          <CardContent className="pt-6 space-y-4">
            <h2 className="text-2xl font-bold mb-4">Why This Feedback Portal?</h2>
            <p className="leading-relaxed">
              In today's fast-paced retail world, understanding our customers is more important than ever. 
              This feedback portal is our commitment to listening, learning, and improving.
            </p>
            <p className="leading-relaxed">
              Using cutting-edge AI technology, we analyze every piece of feedback to identify patterns, 
              prioritize issues, and take meaningful action. Your voice directly shapes our policies, 
              product selection, store ambience, and service quality.
            </p>
            <p className="leading-relaxed font-semibold">
              When you share feedback, you're not just filling a form – you're helping us build a better 
              shopping experience for millions of customers across India.
            </p>
          </CardContent>
        </Card>

        {/* Mission Statement */}
        <div className="text-center space-y-4 py-8">
          <h2 
            className="text-2xl sm:text-3xl font-bold text-[#222222]"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Our Mission
          </h2>
          <p className="text-xl text-gray-700 max-w-3xl mx-auto leading-relaxed">
            To make fashion accessible, delightful, and personal for every Indian, 
            while continuously evolving based on what matters most – <span className="text-[#FF7A00] font-bold">you</span>.
          </p>
        </div>
      </div>
    </div>
  );
};

export default About;
