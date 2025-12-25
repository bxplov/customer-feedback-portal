/**
 * Customer Feedback Portal - Reliance Fashion World
 * Main Application Component
 * 
 * Developed by: Biplov Ghosh
 * Technologies: React, React Router, Tailwind CSS, Shadcn UI
 * Backend: FastAPI, MongoDB
 * 
 * This is the root component that sets up routing and layout structure.
 * The app includes:
 * - Public pages: Home, Submit Feedback, View Feedback, About, Contact, FAQ
 * - Admin Dashboard with authentication
 * - AI Chatbot widget on all pages
 * - Responsive navigation and footer
 */

import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Toaster } from './components/ui/sonner';
import '@/App.css';

// Layout Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import ChatBot from './components/ChatBot';

// Pages
import Home from './pages/Home';
import SubmitFeedback from './pages/SubmitFeedback';
import ViewFeedback from './pages/ViewFeedback';
import AdminDashboard from './pages/AdminDashboard';
import About from './pages/About';
import Contact from './pages/Contact';
import FAQ from './pages/FAQ';

/**
 * Layout Component
 * Wraps page content with Navbar, Footer, and ChatBot
 */
const Layout = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen">
      <Navbar />
      <main className="flex-1">{children}</main>
      <Footer />
      <ChatBot />
    </div>
  );
};

/**
 * Main App Component
 * Sets up routing for all pages
 */
function App() {
  return (
    <BrowserRouter>
      <div className="App">
        <Routes>
          {/* Public Pages with Layout */}
          <Route
            path="/"
            element={
              <Layout>
                <Home />
              </Layout>
            }
          />
          <Route
            path="/submit-feedback"
            element={
              <Layout>
                <SubmitFeedback />
              </Layout>
            }
          />
          <Route
            path="/view-feedback"
            element={
              <Layout>
                <ViewFeedback />
              </Layout>
            }
          />
          <Route
            path="/about"
            element={
              <Layout>
                <About />
              </Layout>
            }
          />
          <Route
            path="/contact"
            element={
              <Layout>
                <Contact />
              </Layout>
            }
          />
          <Route
            path="/faq"
            element={
              <Layout>
                <FAQ />
              </Layout>
            }
          />

          {/* Admin Dashboard (no ChatBot, different layout) */}
          <Route
            path="/admin"
            element={<AdminDashboard />}
          />
        </Routes>

        {/* Toast Notifications */}
        <Toaster position="top-right" />
      </div>
    </BrowserRouter>
  );
}

export default App;
