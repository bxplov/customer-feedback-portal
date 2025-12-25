/**
 * API utility functions for Reliance Fashion World Feedback Portal
 * 
 * This file contains all API call functions to communicate with the backend.
 * Uses axios for HTTP requests.
 * 
 * BASE_URL is fetched from environment variable (REACT_APP_BACKEND_URL)
 */

import axios from 'axios';

const BASE_URL = process.env.REACT_APP_BACKEND_URL;
const API = `${BASE_URL}/api`;

/**
 * Feedback API calls
 */
export const feedbackAPI = {
  // Create new feedback
  create: async (feedbackData) => {
    const response = await axios.post(`${API}/feedback`, feedbackData);
    return response.data;
  },

  // Get all feedback with optional filters
  getAll: async (filters = {}) => {
    const params = new URLSearchParams();
    if (filters.sentiment) params.append('sentiment', filters.sentiment);
    if (filters.category) params.append('category', filters.category);
    if (filters.rating) params.append('rating', filters.rating);
    if (filters.status) params.append('status', filters.status);
    
    const response = await axios.get(`${API}/feedback?${params.toString()}`);
    return response.data;
  },

  // Get feedback by ID
  getById: async (id) => {
    const response = await axios.get(`${API}/feedback/${id}`);
    return response.data;
  },

  // Update feedback (admin)
  update: async (id, updateData) => {
    const response = await axios.put(`${API}/feedback/${id}`, updateData);
    return response.data;
  },

  // Delete feedback (admin)
  delete: async (id) => {
    const response = await axios.delete(`${API}/feedback/${id}`);
    return response.data;
  }
};

/**
 * Analytics API calls (for admin dashboard)
 */
export const analyticsAPI = {
  getSummary: async () => {
    const response = await axios.get(`${API}/analytics/summary`);
    return response.data;
  },

  getByCategory: async () => {
    const response = await axios.get(`${API}/analytics/by-category`);
    return response.data;
  },

  getBySentiment: async () => {
    const response = await axios.get(`${API}/analytics/by-sentiment`);
    return response.data;
  },

  getTimeline: async () => {
    const response = await axios.get(`${API}/analytics/timeline`);
    return response.data;
  }
};

/**
 * Admin API calls
 */
export const adminAPI = {
  login: async (credentials) => {
    const response = await axios.post(`${API}/admin/login`, credentials);
    return response.data;
  }
};

/**
 * Chatbot API calls
 */
export const chatbotAPI = {
  sendMessage: async (message) => {
    const response = await axios.post(`${API}/chatbot/message`, { message });
    return response.data;
  }
};
