/**
 * Submit Feedback Page
 * 
 * Features:
 * - Complete feedback form with validation
 * - Interactive star rating
 * - Smart suggestions as user types
 * - Success confirmation
 * - AI-powered category suggestion (real-time hint)
 */

import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CheckCircle2, Lightbulb } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '../components/ui/card';
import RatingStars from '../components/RatingStars';
import { feedbackAPI } from '../utils/api';
import { suggestCategory } from '../utils/aiSimulation';
import { toast } from 'sonner';

const SubmitFeedback = () => {
  const navigate = useNavigate();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  // Form state
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    channel: '',
    store_location: '',
    visit_date: '',
    rating: 0,
    category: '',
    feedback_text: '',
    wants_response: false
  });

  // Form errors
  const [errors, setErrors] = useState({});

  // AI suggestion
  const [suggestedCategory, setSuggestedCategory] = useState(null);

  // Handle input changes
  const handleChange = (field, value) => {
    setFormData(prev => ({ ...prev, [field]: value }));
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: null }));
    }

    // AI category suggestion when feedback text changes
    if (field === 'feedback_text' && value.length > 20) {
      const suggested = suggestCategory(value);
      if (suggested && suggested !== formData.category) {
        setSuggestedCategory(suggested);
      } else {
        setSuggestedCategory(null);
      }
    }
  };

  // Validation
  const validate = () => {
    const newErrors = {};

    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Invalid email format';
    }
    if (!formData.channel) newErrors.channel = 'Please select visit type';
    if (!formData.store_location) newErrors.store_location = 'Please select location';
    if (!formData.visit_date) newErrors.visit_date = 'Visit date is required';
    if (formData.rating === 0) newErrors.rating = 'Please select a rating';
    if (!formData.category) newErrors.category = 'Please select a category';
    if (!formData.feedback_text.trim()) newErrors.feedback_text = 'Feedback is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!validate()) {
      toast.error('Please fill all required fields');
      return;
    }

    setIsSubmitting(true);

    try {
      await feedbackAPI.create(formData);
      setShowSuccess(true);
      toast.success('Feedback submitted successfully!');
      
      // Reset form after 3 seconds and redirect
      setTimeout(() => {
        navigate('/view-feedback');
      }, 3000);
    } catch (error) {
      console.error('Submission error:', error);
      toast.error('Failed to submit feedback. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Success screen
  if (showSuccess) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-[#F7F7FA] to-white flex items-center justify-center px-4">
        <Card className="max-w-md w-full text-center" data-testid="success-message">
          <CardContent className="pt-12 pb-8">
            <div className="flex justify-center mb-6">
              <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center">
                <CheckCircle2 className="text-green-600" size={48} />
              </div>
            </div>
            <h2 className="text-2xl font-bold text-[#222222] mb-3">Thank You!</h2>
            <p className="text-gray-600 mb-6">
              Your feedback has been submitted successfully. It helps Reliance Fashion World improve and serve you better.
            </p>
            <p className="text-sm text-gray-500">
              Redirecting to feedback page...
            </p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F7F7FA] to-white py-12 px-4">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-8">
          <h1 
            className="text-3xl sm:text-4xl font-bold text-[#222222] mb-3"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Share Your Experience
          </h1>
          <p className="text-lg text-gray-600">
            Your feedback shapes the future of fashion retail
          </p>
        </div>

        <Card>
          <CardHeader>
            <CardTitle>Feedback Form</CardTitle>
            <CardDescription>
              Please fill in all the details. Fields marked with * are required.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Personal Information */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[#222222]">Personal Information</h3>
                
                <div>
                  <Label htmlFor="name">Full Name *</Label>
                  <Input
                    id="name"
                    data-testid="input-name"
                    value={formData.name}
                    onChange={(e) => handleChange('name', e.target.value)}
                    className={errors.name ? 'border-red-500' : ''}
                    placeholder="Enter your name"
                  />
                  {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="email">Email *</Label>
                    <Input
                      id="email"
                      type="email"
                      data-testid="input-email"
                      value={formData.email}
                      onChange={(e) => handleChange('email', e.target.value)}
                      className={errors.email ? 'border-red-500' : ''}
                      placeholder="your@email.com"
                    />
                    {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
                  </div>

                  <div>
                    <Label htmlFor="phone">Phone (Optional)</Label>
                    <Input
                      id="phone"
                      data-testid="input-phone"
                      value={formData.phone}
                      onChange={(e) => handleChange('phone', e.target.value)}
                      placeholder="+91 XXXXX XXXXX"
                    />
                  </div>
                </div>
              </div>

              {/* Visit Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[#222222]">Visit Details</h3>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="channel">Visit Type *</Label>
                    <Select value={formData.channel} onValueChange={(value) => handleChange('channel', value)}>
                      <SelectTrigger data-testid="select-channel" className={errors.channel ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select type" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="In-store">In-store</SelectItem>
                        <SelectItem value="Online Website">Online Website</SelectItem>
                        <SelectItem value="Mobile App">Mobile App</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.channel && <p className="text-red-500 text-sm mt-1">{errors.channel}</p>}
                  </div>

                  <div>
                    <Label htmlFor="store_location">Store Location *</Label>
                    <Select value={formData.store_location} onValueChange={(value) => handleChange('store_location', value)}>
                      <SelectTrigger data-testid="select-location" className={errors.store_location ? 'border-red-500' : ''}>
                        <SelectValue placeholder="Select city" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="Mumbai">Mumbai</SelectItem>
                        <SelectItem value="Delhi">Delhi</SelectItem>
                        <SelectItem value="Bangalore">Bangalore</SelectItem>
                        <SelectItem value="Hyderabad">Hyderabad</SelectItem>
                        <SelectItem value="Ahmedabad">Ahmedabad</SelectItem>
                        <SelectItem value="Online">Online</SelectItem>
                      </SelectContent>
                    </Select>
                    {errors.store_location && <p className="text-red-500 text-sm mt-1">{errors.store_location}</p>}
                  </div>
                </div>

                <div>
                  <Label htmlFor="visit_date">Date of Visit *</Label>
                  <Input
                    id="visit_date"
                    type="date"
                    data-testid="input-visit-date"
                    value={formData.visit_date}
                    onChange={(e) => handleChange('visit_date', e.target.value)}
                    className={errors.visit_date ? 'border-red-500' : ''}
                    max={new Date().toISOString().split('T')[0]}
                  />
                  {errors.visit_date && <p className="text-red-500 text-sm mt-1">{errors.visit_date}</p>}
                </div>
              </div>

              {/* Feedback Details */}
              <div className="space-y-4">
                <h3 className="text-lg font-semibold text-[#222222]">Your Feedback</h3>
                
                <div>
                  <Label>Overall Rating *</Label>
                  <div className="mt-2">
                    <RatingStars
                      rating={formData.rating}
                      onRatingChange={(rating) => handleChange('rating', rating)}
                    />
                  </div>
                  {errors.rating && <p className="text-red-500 text-sm mt-1">{errors.rating}</p>}
                </div>

                <div>
                  <Label htmlFor="category">Category *</Label>
                  <Select value={formData.category} onValueChange={(value) => handleChange('category', value)}>
                    <SelectTrigger data-testid="select-category" className={errors.category ? 'border-red-500' : ''}>
                      <SelectValue placeholder="Select category" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Product Quality">Product Quality</SelectItem>
                      <SelectItem value="Staff Behavior">Staff Behavior</SelectItem>
                      <SelectItem value="Billing & Checkout">Billing & Checkout</SelectItem>
                      <SelectItem value="Store Ambience">Store Ambience</SelectItem>
                      <SelectItem value="Online Experience">Online Experience</SelectItem>
                      <SelectItem value="Others">Others</SelectItem>
                    </SelectContent>
                  </Select>
                  {errors.category && <p className="text-red-500 text-sm mt-1">{errors.category}</p>}
                  
                  {/* AI Category Suggestion */}
                  {suggestedCategory && (
                    <div className="mt-2 p-3 bg-blue-50 border border-blue-200 rounded-lg flex items-start gap-2">
                      <Lightbulb className="text-blue-600 mt-0.5 flex-shrink-0" size={18} />
                      <p className="text-sm text-blue-800">
                        <strong>AI Suggestion:</strong> Based on your feedback, this seems related to <strong>{suggestedCategory}</strong>.
                        {formData.category !== suggestedCategory && (
                          <button
                            type="button"
                            onClick={() => handleChange('category', suggestedCategory)}
                            className="ml-2 underline hover:no-underline"
                          >
                            Use this
                          </button>
                        )}
                      </p>
                    </div>
                  )}
                </div>

                <div>
                  <Label htmlFor="feedback_text">Detailed Feedback *</Label>
                  <Textarea
                    id="feedback_text"
                    data-testid="textarea-feedback"
                    value={formData.feedback_text}
                    onChange={(e) => handleChange('feedback_text', e.target.value)}
                    className={errors.feedback_text ? 'border-red-500' : ''}
                    placeholder="Tell us about your experience... (Please mention date, time, and specific details for faster resolution)"
                    rows={5}
                  />
                  {errors.feedback_text && <p className="text-red-500 text-sm mt-1">{errors.feedback_text}</p>}
                  <p className="text-sm text-gray-500 mt-1">
                    {formData.feedback_text.length} characters
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    id="wants_response"
                    data-testid="checkbox-wants-response"
                    checked={formData.wants_response}
                    onChange={(e) => handleChange('wants_response', e.target.checked)}
                    className="w-4 h-4 text-[#003399] border-gray-300 rounded focus:ring-[#003399]"
                  />
                  <Label htmlFor="wants_response" className="cursor-pointer">
                    I would like a response from the team
                  </Label>
                </div>
              </div>

              {/* Submit Button */}
              <div className="pt-4">
                <Button
                  type="submit"
                  data-testid="submit-feedback-button"
                  disabled={isSubmitting}
                  className="w-full bg-[#FF7A00] hover:bg-[#e66d00] text-white py-6 text-lg rounded-full transition-all duration-300 hover:shadow-lg"
                >
                  {isSubmitting ? 'Submitting...' : 'Submit Feedback'}
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default SubmitFeedback;
