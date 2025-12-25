/**
 * View Feedback Page
 * 
 * Public page to view all customer feedback
 * Features:
 * - List of feedback entries
 * - Filters (sentiment, category, rating)
 * - Search functionality
 * - Sorting options
 * - Sentiment and rating display
 */

import React, { useState, useEffect } from 'react';
import { Search, Filter, Star } from 'lucide-react';
import { Card, CardContent } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Badge } from '../components/ui/badge';
import { feedbackAPI } from '../utils/api';
import { getSentimentColor } from '../utils/aiSimulation';

const ViewFeedback = () => {
  const [feedbackList, setFeedbackList] = useState([]);
  const [filteredList, setFilteredList] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  
  // Filters
  const [filters, setFilters] = useState({
    sentiment: '',
    category: '',
    rating: '',
    searchText: ''
  });

  const [sortBy, setSortBy] = useState('newest');

  // Fetch all feedback on load
  useEffect(() => {
    fetchFeedback();
  }, []);

  const fetchFeedback = async () => {
    try {
      setIsLoading(true);
      const data = await feedbackAPI.getAll();
      setFeedbackList(data);
      setFilteredList(data);
    } catch (error) {
      console.error('Failed to fetch feedback:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Apply filters and search
  useEffect(() => {
    let result = [...feedbackList];

    // Apply sentiment filter
    if (filters.sentiment) {
      result = result.filter(fb => fb.sentiment === filters.sentiment);
    }

    // Apply category filter
    if (filters.category) {
      result = result.filter(fb => fb.category === filters.category);
    }

    // Apply rating filter
    if (filters.rating) {
      result = result.filter(fb => fb.rating === parseInt(filters.rating));
    }

    // Apply search
    if (filters.searchText) {
      const searchLower = filters.searchText.toLowerCase();
      result = result.filter(
        fb =>
          fb.name.toLowerCase().includes(searchLower) ||
          fb.feedback_text.toLowerCase().includes(searchLower) ||
          fb.category.toLowerCase().includes(searchLower)
      );
    }

    // Apply sorting
    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.submitted_at) - new Date(a.submitted_at));
    } else if (sortBy === 'oldest') {
      result.sort((a, b) => new Date(a.submitted_at) - new Date(b.submitted_at));
    } else if (sortBy === 'highest-rating') {
      result.sort((a, b) => b.rating - a.rating);
    } else if (sortBy === 'lowest-rating') {
      result.sort((a, b) => a.rating - b.rating);
    }

    setFilteredList(result);
  }, [feedbackList, filters, sortBy]);

  const handleFilterChange = (key, value) => {
    setFilters(prev => ({ ...prev, [key]: value }));
  };

  const clearFilters = () => {
    setFilters({
      sentiment: '',
      category: '',
      rating: '',
      searchText: ''
    });
    setSortBy('newest');
  };

  // Format date
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F7F7FA] to-white py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h1 
            className="text-3xl sm:text-4xl font-bold text-[#222222] mb-3"
            style={{ fontFamily: 'Space Grotesk, sans-serif' }}
          >
            Customer Feedback
          </h1>
          <p className="text-lg text-gray-600">
            Read what our customers are saying about their experience
          </p>
        </div>

        {/* Filters Bar */}
        <Card className="mb-8">
          <CardContent className="pt-6">
            <div className="space-y-4">
              {/* Search */}
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" size={20} />
                <Input
                  placeholder="Search feedback..."
                  data-testid="search-feedback"
                  value={filters.searchText}
                  onChange={(e) => handleFilterChange('searchText', e.target.value)}
                  className="pl-10"
                />
              </div>

              {/* Filters Row */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                <Select value={filters.sentiment} onValueChange={(value) => handleFilterChange('sentiment', value)}>
                  <SelectTrigger data-testid="filter-sentiment">
                    <SelectValue placeholder="Sentiment" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Sentiments</SelectItem>
                    <SelectItem value="Positive">Positive</SelectItem>
                    <SelectItem value="Neutral">Neutral</SelectItem>
                    <SelectItem value="Negative">Negative</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filters.category} onValueChange={(value) => handleFilterChange('category', value)}>
                  <SelectTrigger data-testid="filter-category">
                    <SelectValue placeholder="Category" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Categories</SelectItem>
                    <SelectItem value="Product Quality">Product Quality</SelectItem>
                    <SelectItem value="Staff Behavior">Staff Behavior</SelectItem>
                    <SelectItem value="Billing & Checkout">Billing & Checkout</SelectItem>
                    <SelectItem value="Store Ambience">Store Ambience</SelectItem>
                    <SelectItem value="Online Experience">Online Experience</SelectItem>
                    <SelectItem value="Others">Others</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={filters.rating} onValueChange={(value) => handleFilterChange('rating', value)}>
                  <SelectTrigger data-testid="filter-rating">
                    <SelectValue placeholder="Rating" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All Ratings</SelectItem>
                    <SelectItem value="5">5 Stars</SelectItem>
                    <SelectItem value="4">4 Stars</SelectItem>
                    <SelectItem value="3">3 Stars</SelectItem>
                    <SelectItem value="2">2 Stars</SelectItem>
                    <SelectItem value="1">1 Star</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger data-testid="sort-by">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="newest">Newest First</SelectItem>
                    <SelectItem value="oldest">Oldest First</SelectItem>
                    <SelectItem value="highest-rating">Highest Rating</SelectItem>
                    <SelectItem value="lowest-rating">Lowest Rating</SelectItem>
                  </SelectContent>
                </Select>

                <button
                  onClick={clearFilters}
                  data-testid="clear-filters"
                  className="px-4 py-2 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-md transition-colors text-sm font-medium"
                >
                  Clear Filters
                </button>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Results Count */}
        <div className="mb-4 text-gray-600">
          Showing {filteredList.length} of {feedbackList.length} feedback entries
        </div>

        {/* Feedback List */}
        {isLoading ? (
          <div className="text-center py-12">
            <div className="inline-block w-12 h-12 border-4 border-[#003399] border-t-transparent rounded-full animate-spin" />
            <p className="mt-4 text-gray-600">Loading feedback...</p>
          </div>
        ) : filteredList.length === 0 ? (
          <Card>
            <CardContent className="py-12 text-center">
              <Filter className="mx-auto text-gray-400 mb-4" size={48} />
              <p className="text-gray-600 text-lg">No feedback found matching your filters.</p>
              <button
                onClick={clearFilters}
                className="mt-4 text-[#FF7A00] hover:underline font-medium"
              >
                Clear filters
              </button>
            </CardContent>
          </Card>
        ) : (
          <div className="space-y-4">
            {filteredList.map((feedback) => (
              <Card 
                key={feedback.id} 
                className="hover:shadow-lg transition-shadow duration-300 border-l-4"
                style={{
                  borderLeftColor:
                    feedback.sentiment === 'Positive'
                      ? '#22c55e'
                      : feedback.sentiment === 'Negative'
                      ? '#ef4444'
                      : '#9ca3af'
                }}
                data-testid={`feedback-card-${feedback.id}`}
              >
                <CardContent className="pt-6">
                  <div className="flex flex-col sm:flex-row justify-between gap-4">
                    <div className="flex-1 space-y-3">
                      {/* Header: Name and Date */}
                      <div className="flex items-start justify-between">
                        <div>
                          <h3 className="text-lg font-semibold text-[#222222]">{feedback.name}</h3>
                          <p className="text-sm text-gray-500">
                            {feedback.channel} • {feedback.store_location} • {formatDate(feedback.submitted_at)}
                          </p>
                        </div>
                      </div>

                      {/* Rating */}
                      <div className="flex items-center gap-1">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <Star
                            key={star}
                            size={18}
                            className={
                              star <= feedback.rating
                                ? 'fill-[#FF7A00] text-[#FF7A00]'
                                : 'text-gray-300'
                            }
                          />
                        ))}
                        <span className="ml-2 text-sm text-gray-600">({feedback.rating}/5)</span>
                      </div>

                      {/* Badges */}
                      <div className="flex flex-wrap gap-2">
                        <Badge className={getSentimentColor(feedback.sentiment)}>
                          {feedback.sentiment}
                        </Badge>
                        <Badge variant="outline">{feedback.category}</Badge>
                      </div>

                      {/* Feedback Text */}
                      <p className="text-gray-700 leading-relaxed">{feedback.feedback_text}</p>

                      {/* Admin Response (if any) */}
                      {feedback.admin_response && (
                        <div className="mt-4 p-4 bg-blue-50 border-l-4 border-blue-400 rounded">
                          <p className="text-sm font-semibold text-blue-900 mb-1">
                            Response from Reliance Fashion World:
                          </p>
                          <p className="text-sm text-blue-800">{feedback.admin_response}</p>
                        </div>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default ViewFeedback;
