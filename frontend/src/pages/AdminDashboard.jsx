/**
 * Admin Dashboard Page
 * 
 * Features:
 * - Admin login (mock)
 * - Summary statistics cards
 * - Charts (bar, pie, line) using recharts
 * - Feedback management table
 * - Status update and admin responses
 * - AI-generated insights
 */

import React, { useState, useEffect } from 'react';
import { BarChart, Bar, PieChart, Pie, LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, Cell, ResponsiveContainer } from 'recharts';
import { LogIn, TrendingUp, MessageSquare, Star, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '../components/ui/card';
import { Input } from '../components/ui/input';
import { Button } from '../components/ui/button';
import { Label } from '../components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { Textarea } from '../components/ui/textarea';
import { Badge } from '../components/ui/badge';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { adminAPI, analyticsAPI, feedbackAPI } from '../utils/api';
import { getSentimentColor, getStatusColor } from '../utils/aiSimulation';
import { toast } from 'sonner';

const AdminDashboard = () => {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [credentials, setCredentials] = useState({ username: '', password: '' });
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  
  // Dashboard data
  const [summary, setSummary] = useState(null);
  const [categoryData, setCategoryData] = useState([]);
  const [sentimentData, setSentimentData] = useState([]);
  const [timelineData, setTimelineData] = useState([]);
  const [feedbackList, setFeedbackList] = useState([]);
  const [editingResponse, setEditingResponse] = useState(null);

  // Fetch all dashboard data
  const fetchDashboardData = async () => {
    try {
      // Fetch summary
      const summaryData = await analyticsAPI.getSummary();
      setSummary(summaryData);

      // Fetch category distribution
      const categoryResponse = await analyticsAPI.getByCategory();
      const categoryChartData = Object.entries(categoryResponse).map(([name, value]) => ({
        name,
        value
      }));
      setCategoryData(categoryChartData);

      // Fetch sentiment distribution
      const sentimentResponse = await analyticsAPI.getBySentiment();
      const sentimentChartData = Object.entries(sentimentResponse).map(([name, value]) => ({
        name,
        value
      }));
      setSentimentData(sentimentChartData);

      // Fetch timeline
      const timelineResponse = await analyticsAPI.getTimeline();
      const timelineChartData = Object.entries(timelineResponse).map(([date, count]) => ({
        date,
        count
      }));
      setTimelineData(timelineChartData);

      // Fetch all feedback
      const allFeedback = await feedbackAPI.getAll();
      setFeedbackList(allFeedback);
    } catch (error) {
      console.error('Failed to fetch dashboard data:', error);
      toast.error('Failed to load dashboard data');
    }
  };

  useEffect(() => {
    if (isLoggedIn) {
      fetchDashboardData();
    }
  }, [isLoggedIn]);

  // Handle login
  const handleLogin = async (e) => {
    e.preventDefault();
    setIsLoggingIn(true);

    try {
      const response = await adminAPI.login(credentials);
      if (response.success) {
        setIsLoggedIn(true);
        toast.success('Login successful!');
      }
    } catch (error) {
      console.error('Login error:', error);
      toast.error('Invalid credentials. Use: admin / admin123');
    } finally {
      setIsLoggingIn(false);
    }
  };

  // Handle status update
  const handleStatusUpdate = async (feedbackId, newStatus) => {
    try {
      await feedbackAPI.update(feedbackId, { status: newStatus });
      toast.success('Status updated successfully');
      fetchDashboardData();
    } catch (error) {
      console.error('Status update error:', error);
      toast.error('Failed to update status');
    }
  };

  // Handle admin response
  const handleSaveResponse = async (feedbackId, response) => {
    try {
      await feedbackAPI.update(feedbackId, { admin_response: response });
      toast.success('Response saved successfully');
      setEditingResponse(null);
      fetchDashboardData();
    } catch (error) {
      console.error('Response save error:', error);
      toast.error('Failed to save response');
    }
  };

  // Chart colors
  const SENTIMENT_COLORS = {
    Positive: '#22c55e',
    Neutral: '#9ca3af',
    Negative: '#ef4444'
  };

  const CATEGORY_COLORS = ['#003399', '#FF7A00', '#0044bb', '#ff8c1a', '#0055dd', '#ffa033'];

  // Login Screen
  if (!isLoggedIn) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-[#003399] to-[#0044bb] flex items-center justify-center px-4">
        <Card className="w-full max-w-md">
          <CardHeader>
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-[#FF7A00] rounded-full flex items-center justify-center">
                <LogIn className="text-white" size={32} />
              </div>
            </div>
            <CardTitle className="text-center text-2xl">Admin Login</CardTitle>
            <p className="text-center text-gray-600 text-sm mt-2">
              Reliance Fashion World - Feedback Portal
            </p>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleLogin} className="space-y-4">
              <div>
                <Label htmlFor="username">Username</Label>
                <Input
                  id="username"
                  data-testid="admin-username"
                  value={credentials.username}
                  onChange={(e) => setCredentials({ ...credentials, username: e.target.value })}
                  placeholder="Enter username"
                  required
                />
              </div>
              <div>
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  data-testid="admin-password"
                  value={credentials.password}
                  onChange={(e) => setCredentials({ ...credentials, password: e.target.value })}
                  placeholder="Enter password"
                  required
                />
              </div>
              <Button
                type="submit"
                data-testid="admin-login-button"
                disabled={isLoggingIn}
                className="w-full bg-[#FF7A00] hover:bg-[#e66d00]"
              >
                {isLoggingIn ? 'Logging in...' : 'Login'}
              </Button>
              <p className="text-sm text-center text-gray-500 mt-4">
                Demo credentials: admin / admin123
              </p>
            </form>
          </CardContent>
        </Card>
      </div>
    );
  }

  // Dashboard Screen
  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F7F7FA] to-white py-12 px-4">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Header */}
        <div className="flex justify-between items-center">
          <div>
            <h1 
              className="text-3xl sm:text-4xl font-bold text-[#222222]"
              style={{ fontFamily: 'Space Grotesk, sans-serif' }}
            >
              Admin Dashboard
            </h1>
            <p className="text-gray-600 mt-1">Manage feedback and view insights</p>
          </div>
          <Button
            onClick={() => setIsLoggedIn(false)}
            variant="outline"
            data-testid="admin-logout-button"
          >
            Logout
          </Button>
        </div>

        {/* Summary Cards */}
        {summary && (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <Card className="bg-gradient-to-br from-[#003399] to-[#0044bb] text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Total Feedback</p>
                    <p className="text-4xl font-bold mt-2">{summary.total_feedback}</p>
                  </div>
                  <MessageSquare size={40} className="text-white/30" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-[#FF7A00] to-[#ff8c1a] text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Average Rating</p>
                    <p className="text-4xl font-bold mt-2">{summary.avg_rating}/5</p>
                  </div>
                  <Star size={40} className="text-white/30" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-green-500 to-green-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Positive</p>
                    <p className="text-4xl font-bold mt-2">{summary.sentiments.Positive}</p>
                  </div>
                  <TrendingUp size={40} className="text-white/30" />
                </div>
              </CardContent>
            </Card>

            <Card className="bg-gradient-to-br from-red-500 to-red-600 text-white">
              <CardContent className="pt-6">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-white/80 text-sm">Negative</p>
                    <p className="text-4xl font-bold mt-2">{summary.sentiments.Negative}</p>
                  </div>
                  <AlertCircle size={40} className="text-white/30" />
                </div>
              </CardContent>
            </Card>
          </div>
        )}

        {/* AI Insights Panel */}
        {summary && summary.insights && (
          <Card className="bg-gradient-to-r from-purple-50 to-blue-50 border-2 border-purple-200">
            <CardHeader>
              <CardTitle className="text-[#003399] flex items-center gap-2">
                <span className="text-2xl">🤖</span> AI-Generated Insights
              </CardTitle>
            </CardHeader>
            <CardContent>
              <ul className="space-y-2">
                {summary.insights.map((insight, index) => (
                  <li key={index} className="flex items-start gap-2">
                    <span className="text-[#FF7A00] mt-1">•</span>
                    <span className="text-gray-700">{insight}</span>
                  </li>
                ))}
              </ul>
            </CardContent>
          </Card>
        )}

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Category Distribution Bar Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Feedback by Category</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={categoryData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="name" angle={-45} textAnchor="end" height={100} style={{ fontSize: '12px' }} />
                  <YAxis />
                  <Tooltip />
                  <Bar dataKey="value" fill="#003399">
                    {categoryData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={CATEGORY_COLORS[index % CATEGORY_COLORS.length]} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>

          {/* Sentiment Distribution Pie Chart */}
          <Card>
            <CardHeader>
              <CardTitle>Sentiment Distribution</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={300}>
                <PieChart>
                  <Pie
                    data={sentimentData}
                    cx="50%"
                    cy="50%"
                    labelLine={false}
                    label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                    outerRadius={100}
                    fill="#8884d8"
                    dataKey="value"
                  >
                    {sentimentData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={SENTIMENT_COLORS[entry.name]} />
                    ))}
                  </Pie>
                  <Tooltip />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </div>

        {/* Timeline Line Chart */}
        {timelineData.length > 0 && (
          <Card>
            <CardHeader>
              <CardTitle>Feedback Timeline</CardTitle>
            </CardHeader>
            <CardContent>
              <ResponsiveContainer width="100%" height={250}>
                <LineChart data={timelineData}>
                  <CartesianGrid strokeDasharray="3 3" />
                  <XAxis dataKey="date" />
                  <YAxis />
                  <Tooltip />
                  <Legend />
                  <Line type="monotone" dataKey="count" stroke="#FF7A00" strokeWidth={2} />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        )}

        {/* Feedback Management Table */}
        <Card>
          <CardHeader>
            <CardTitle>Feedback Management</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Customer</TableHead>
                    <TableHead>Rating</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Sentiment</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {feedbackList.map((feedback) => (
                    <TableRow key={feedback.id}>
                      <TableCell>
                        <div>
                          <p className="font-medium">{feedback.name}</p>
                          <p className="text-xs text-gray-500">{feedback.email}</p>
                        </div>
                      </TableCell>
                      <TableCell>{feedback.rating}/5</TableCell>
                      <TableCell>{feedback.category}</TableCell>
                      <TableCell>
                        <Badge className={getSentimentColor(feedback.sentiment)}>
                          {feedback.sentiment}
                        </Badge>
                      </TableCell>
                      <TableCell>
                        <Select
                          value={feedback.status}
                          onValueChange={(value) => handleStatusUpdate(feedback.id, value)}
                        >
                          <SelectTrigger className="w-32">
                            <SelectValue />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="New">New</SelectItem>
                            <SelectItem value="In Review">In Review</SelectItem>
                            <SelectItem value="Resolved">Resolved</SelectItem>
                          </SelectContent>
                        </Select>
                      </TableCell>
                      <TableCell>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => setEditingResponse(feedback.id)}
                        >
                          Respond
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          </CardContent>
        </Card>

        {/* Response Dialog */}
        {editingResponse && (
          <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
            <Card className="w-full max-w-2xl">
              <CardHeader>
                <CardTitle>Add Admin Response</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {(() => {
                  const feedback = feedbackList.find(fb => fb.id === editingResponse);
                  return (
                    <>
                      <div className="p-4 bg-gray-50 rounded-lg">
                        <p className="text-sm text-gray-600 mb-2"><strong>Customer:</strong> {feedback.name}</p>
                        <p className="text-sm text-gray-600 mb-2"><strong>Feedback:</strong></p>
                        <p className="text-gray-700">{feedback.feedback_text}</p>
                      </div>
                      <div>
                        <Label>Your Response</Label>
                        <Textarea
                          defaultValue={feedback.admin_response}
                          placeholder="Type your response to the customer..."
                          rows={4}
                          id="admin-response-textarea"
                        />
                      </div>
                      <div className="flex gap-2 justify-end">
                        <Button
                          variant="outline"
                          onClick={() => setEditingResponse(null)}
                        >
                          Cancel
                        </Button>
                        <Button
                          className="bg-[#FF7A00] hover:bg-[#e66d00]"
                          onClick={() => {
                            const responseText = document.getElementById('admin-response-textarea').value;
                            handleSaveResponse(editingResponse, responseText);
                          }}
                        >
                          Save Response
                        </Button>
                      </div>
                    </>
                  );
                })()}
              </CardContent>
            </Card>
          </div>
        )}
      </div>
    </div>
  );
};

export default AdminDashboard;
