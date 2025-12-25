/**
 * AI Simulation Utilities
 * 
 * This file contains simulated AI functions for:
 * 1. Sentiment Analysis
 * 2. Category Suggestion
 * 3. Form Auto-completion
 * 
 * Note: These are client-side simulations for demonstration.
 * The actual AI processing happens on the backend.
 * These functions are used for real-time UI hints and suggestions.
 */

/**
 * Analyze sentiment of text (client-side preview)
 * Returns: Positive, Neutral, or Negative
 */
export const analyzeSentiment = (text) => {
  if (!text) return 'Neutral';
  
  const lowerText = text.toLowerCase();
  
  const positiveWords = [
    'excellent', 'great', 'amazing', 'wonderful', 'fantastic', 'good',
    'helpful', 'polite', 'professional', 'satisfied', 'happy', 'love',
    'perfect', 'recommend', 'impressed', 'quality', 'best'
  ];
  
  const negativeWords = [
    'bad', 'poor', 'terrible', 'horrible', 'worst', 'disappointed',
    'rude', 'unprofessional', 'slow', 'issue', 'problem', 'complaint',
    'delay', 'wrong', 'missing', 'defective', 'unhappy', 'never'
  ];
  
  const positiveCount = positiveWords.filter(word => lowerText.includes(word)).length;
  const negativeCount = negativeWords.filter(word => lowerText.includes(word)).length;
  
  if (positiveCount > negativeCount) return 'Positive';
  if (negativeCount > positiveCount) return 'Negative';
  return 'Neutral';
};

/**
 * Suggest category based on feedback text
 */
export const suggestCategory = (text) => {
  if (!text) return null;
  
  const lowerText = text.toLowerCase();
  
  if (/product|quality|size|material|clothing|defect|damaged/.test(lowerText)) {
    return 'Product Quality';
  }
  if (/staff|employee|service|rude|helpful|polite|attendant/.test(lowerText)) {
    return 'Staff Behavior';
  }
  if (/billing|checkout|payment|cashier|bill|price|discount/.test(lowerText)) {
    return 'Billing & Checkout';
  }
  if (/store|ambience|cleanliness|atmosphere|space|music/.test(lowerText)) {
    return 'Store Ambience';
  }
  if (/website|app|online|delivery|shipping|order/.test(lowerText)) {
    return 'Online Experience';
  }
  
  return 'Others';
};

/**
 * Get smart suggestions for common feedback phrases
 */
export const getSmartSuggestions = (text) => {
  const lowerText = text.toLowerCase();
  const suggestions = [];
  
  // Suggest mentioning specific details
  if (lowerText.length > 10 && lowerText.length < 50) {
    if (!lowerText.includes('date') && !lowerText.includes('time')) {
      suggestions.push('Tip: Mention date and time for faster resolution.');
    }
    if (!lowerText.includes('branch') && !lowerText.includes('store')) {
      suggestions.push('Tip: Specify the branch location.');
    }
  }
  
  return suggestions;
};

/**
 * Get sentiment badge color
 */
export const getSentimentColor = (sentiment) => {
  switch (sentiment) {
    case 'Positive':
      return 'bg-green-100 text-green-800';
    case 'Negative':
      return 'bg-red-100 text-red-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};

/**
 * Get status badge color
 */
export const getStatusColor = (status) => {
  switch (status) {
    case 'New':
      return 'bg-blue-100 text-blue-800';
    case 'In Review':
      return 'bg-yellow-100 text-yellow-800';
    case 'Resolved':
      return 'bg-green-100 text-green-800';
    default:
      return 'bg-gray-100 text-gray-800';
  }
};
