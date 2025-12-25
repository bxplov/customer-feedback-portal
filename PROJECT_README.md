# Customer Feedback Portal - Reliance Fashion World

## College Semester Project Documentation

**Project Name:** Customer Feedback Portal for Reliance Fashion World  
**Developed by:** Biplov Ghosh  
**Technologies Used:** React, FastAPI, MongoDB, Tailwind CSS, Shadcn UI, Recharts  
**Project Type:** Full-Stack Web Application

---

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [System Architecture](#system-architecture)
5. [AI Integration](#ai-integration)
6. [Setup Instructions](#setup-instructions)
7. [User Guide](#user-guide)
8. [Code Structure](#code-structure)
9. [Database Schema](#database-schema)
10. [API Documentation](#api-documentation)
11. [Testing](#testing)
12. [Future Enhancements](#future-enhancements)
13. [Credits](#credits)

---

## Project Overview

The Customer Feedback Portal is a comprehensive web application designed for Reliance Fashion World, a fictional fashion retail company. The portal enables customers to submit feedback about their shopping experience, view feedback from other customers, and allows administrators to manage and analyze feedback using AI-powered insights.

### Purpose

In today's competitive retail environment, understanding customer sentiment is crucial. This portal:
- Collects structured customer feedback
- Analyzes sentiment using AI (simulated)
- Provides actionable insights to management
- Improves customer satisfaction through responsive action

---

## Features

### For Customers

1. **Submit Feedback**
   - Easy-to-use form with validation
   - Star rating system (1-5 stars)
   - Category selection (Product Quality, Staff Behavior, etc.)
   - Optional phone number
   - Request response option
   - Real-time AI category suggestions

2. **View Feedback**
   - Browse all customer reviews
   - Filter by sentiment (Positive/Neutral/Negative)
   - Filter by category
   - Filter by rating
   - Search functionality
   - Sort by date or rating

3. **AI Chatbot**
   - 24/7 virtual assistant
   - Navigation help
   - FAQ answers
   - Form assistance
   - Sentiment detection

### For Administrators

1. **Dashboard**
   - Summary statistics (total feedback, average rating, sentiment breakdown)
   - Bar chart: Feedback by category
   - Pie chart: Sentiment distribution
   - Line chart: Feedback timeline
   - AI-generated insights

2. **Feedback Management**
   - View all feedback entries
   - Update status (New → In Review → Resolved)
   - Add admin responses
   - Filter and search capabilities

---

## Technology Stack

### Frontend
- **React 19** - UI library
- **React Router** - Navigation
- **Tailwind CSS** - Styling
- **Shadcn UI** - Component library
- **Recharts** - Data visualization
- **Axios** - HTTP client
- **Sonner** - Toast notifications

### Backend
- **FastAPI** - Python web framework
- **MongoDB** - NoSQL database
- **Motor** - Async MongoDB driver
- **Pydantic** - Data validation
- **Python 3.10+**

### Design
- **Color Scheme:**
  - Primary: Royal Blue (#003399)
  - Accent: Vibrant Orange (#FF7A00)
  - Background: Off-white (#F7F7FA)
- **Typography:**
  - Headings: Space Grotesk
  - Body: Inter

---

## System Architecture

```
┌─────────────┐
│   Browser   │
│  (React)    │
└──────┬──────┘
       │
       │ HTTP/REST
       │
┌──────▼──────┐
│   FastAPI   │
│  Backend    │
└──────┬──────┘
       │
       │ Async
       │
┌──────▼──────┐
│  MongoDB    │
│  Database   │
└─────────────┘
```

### Request Flow

1. User interacts with React frontend
2. Frontend makes API call to FastAPI backend
3. Backend processes request and queries MongoDB
4. AI functions analyze data (sentiment, category)
5. Response sent back to frontend
6. UI updates with data

---

## AI Integration

### Note on AI Implementation

The AI features in this project are **simulated using rule-based logic and keyword matching**. This approach was chosen for educational purposes and to demonstrate how AI would be integrated in a production system.

### AI Features

1. **Sentiment Analysis**
   - **Location:** `backend/server.py` (function: `analyze_sentiment`)
   - **How it works:** 
     - Counts positive keywords (excellent, great, amazing, etc.)
     - Counts negative keywords (bad, poor, terrible, etc.)
     - Returns sentiment based on keyword frequency
   - **In production:** Would use NLP APIs like OpenAI's GPT or specialized sentiment analysis services

2. **Category Suggestion**
   - **Location:** `backend/server.py` (function: `suggest_category`)
   - **How it works:**
     - Matches keywords in feedback text to predefined categories
     - Example: "staff", "employee" → Staff Behavior
   - **In production:** Would use machine learning classification models

3. **Admin Insights Generation**
   - **Location:** `backend/server.py` (function: `generate_admin_summary`)
   - **How it works:**
     - Aggregates statistics from feedback
     - Generates human-readable summary sentences
   - **In production:** Would use GPT-4 for natural language generation

4. **Chatbot**
   - **Location:** `backend/server.py` (endpoint: `/api/chatbot/message`)
   - **How it works:**
     - Rule-based pattern matching
     - Predefined responses for common queries
   - **In production:** Would integrate with conversational AI like OpenAI's ChatGPT

---

## Setup Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+
- MongoDB
- yarn

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd app
   ```

2. **Backend Setup**
   ```bash
   cd backend
   pip install -r requirements.txt
   ```

3. **Frontend Setup**
   ```bash
   cd frontend
   yarn install
   ```

4. **Environment Variables**
   
   Backend (`.env`):
   ```
   MONGO_URL=mongodb://localhost:27017
   DB_NAME=reliance_feedback_portal
   CORS_ORIGINS=*
   ```
   
   Frontend (`.env`):
   ```
   REACT_APP_BACKEND_URL=http://localhost:8001
   ```

5. **Run Database Seeder (Optional)**
   ```bash
   python scripts/seed_data.py
   ```

6. **Start Services**
   
   Backend:
   ```bash
   cd backend
   uvicorn server:app --host 0.0.0.0 --port 8001
   ```
   
   Frontend:
   ```bash
   cd frontend
   yarn start
   ```

7. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:8001/docs

---

## User Guide

### For Customers

1. **Submit Feedback**
   - Navigate to "Submit Feedback" page
   - Fill in your details (name, email, phone)
   - Select visit type and location
   - Choose your visit date
   - Rate your experience (1-5 stars)
   - Select category
   - Write detailed feedback
   - Check "I would like a response" if you want to hear back
   - Click "Submit Feedback"

2. **View Reviews**
   - Navigate to "View Feedback"
   - Use filters to narrow down reviews
   - Search for specific keywords
   - Sort by newest, oldest, or rating

3. **Use Chatbot**
   - Click orange chat button in bottom-right
   - Type your question or select quick replies
   - Get instant assistance

### For Administrators

1. **Login**
   - Navigate to "Admin" page
   - Username: `admin`
   - Password: `admin123`
   - Click "Login"

2. **View Dashboard**
   - See summary statistics
   - View charts and graphs
   - Read AI-generated insights

3. **Manage Feedback**
   - Scroll to "Feedback Management" table
   - Update status using dropdown
   - Click "Respond" to add admin response
   - Type response and click "Save Response"

---

## Code Structure

```
app/
├── backend/
│   ├── server.py           # Main FastAPI application
│   ├── .env                # Environment variables
│   └── requirements.txt    # Python dependencies
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ui/         # Shadcn UI components
│   │   │   ├── Navbar.jsx  # Navigation bar
│   │   │   ├── Footer.jsx  # Footer
│   │   │   ├── ChatBot.jsx # AI chatbot widget
│   │   │   └── RatingStars.jsx
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── SubmitFeedback.jsx
│   │   │   ├── ViewFeedback.jsx
│   │   │   ├── AdminDashboard.jsx
│   │   │   ├── About.jsx
│   │   │   ├── Contact.jsx
│   │   │   └── FAQ.jsx
│   │   ├── utils/
│   │   │   ├── api.js      # API functions
│   │   │   └── aiSimulation.js
│   │   ├── App.js          # Main app component
│   │   └── App.css         # Global styles
│   ├── package.json
│   └── .env
│
└── scripts/
    └── seed_data.py        # Database seeding script
```

---

## Database Schema

### Feedback Collection

```javascript
{
  id: String (UUID),
  name: String,
  email: String (validated),
  phone: String (optional),
  channel: String (In-store/Online Website/Mobile App),
  store_location: String,
  visit_date: String (ISO date),
  rating: Integer (1-5),
  category: String,
  feedback_text: String,
  wants_response: Boolean,
  sentiment: String (Positive/Neutral/Negative), // AI-generated
  status: String (New/In Review/Resolved),
  admin_response: String,
  submitted_at: DateTime (ISO)
}
```

---

## API Documentation

### Feedback Endpoints

**POST /api/feedback**
- Create new feedback entry
- Request body: `FeedbackCreate` model
- Returns: Complete `Feedback` object with AI sentiment

**GET /api/feedback**
- Get all feedback (with optional filters)
- Query params: sentiment, category, rating, status
- Returns: Array of `Feedback` objects

**GET /api/feedback/{id}**
- Get single feedback by ID
- Returns: `Feedback` object

**PUT /api/feedback/{id}**
- Update feedback (admin only)
- Request body: status and/or admin_response
- Returns: Updated `Feedback` object

### Analytics Endpoints

**GET /api/analytics/summary**
- Get overall summary with AI insights
- Returns: Total count, sentiments, avg rating, insights

**GET /api/analytics/by-category**
- Get feedback count per category
- Returns: Object with category counts

**GET /api/analytics/by-sentiment**
- Get feedback count per sentiment
- Returns: Object with sentiment counts

**GET /api/analytics/timeline**
- Get feedback count over time
- Returns: Object with date-count pairs

### Admin Endpoints

**POST /api/admin/login**
- Mock admin authentication
- Request body: username, password
- Returns: Success message and user info

### Chatbot Endpoints

**POST /api/chatbot/message**
- Send message to AI chatbot
- Request body: message text
- Returns: Bot response, action, quick replies

---

## Testing

### Manual Testing Checklist

#### Feedback Submission
- [ ] Form validation works (required fields)
- [ ] Email validation works
- [ ] Star rating selection works
- [ ] Category dropdown works
- [ ] Feedback text accepts input
- [ ] Success message appears after submission
- [ ] Data appears in View Feedback page

#### View Feedback
- [ ] Feedback list displays correctly
- [ ] Filters work (sentiment, category, rating)
- [ ] Search functionality works
- [ ] Sort options work
- [ ] Pagination (if implemented)

#### Admin Dashboard
- [ ] Login with correct credentials works
- [ ] Login with wrong credentials fails
- [ ] Summary cards show correct data
- [ ] Charts render correctly
- [ ] Feedback table displays
- [ ] Status update works
- [ ] Admin response works

#### Chatbot
- [ ] Chatbot opens and closes
- [ ] Messages send and receive
- [ ] Quick replies work
- [ ] Navigation actions work

### Test Data

Use the provided `scripts/seed_data.py` to populate the database with 10 sample feedback entries for testing.

---

## Future Enhancements

1. **Real AI Integration**
   - Integrate OpenAI GPT for sentiment analysis
   - Use ML models for category classification
   - Implement advanced chatbot with conversation memory

2. **User Authentication**
   - Customer login/signup
   - Save feedback history
   - Profile management

3. **Email Notifications**
   - Send confirmation emails on feedback submission
   - Notify customers when admin responds
   - Weekly summary emails for admins

4. **Advanced Analytics**
   - Trend analysis over time
   - Predictive analytics
   - Comparison with competitors
   - Export reports (PDF/Excel)

5. **Mobile App**
   - React Native mobile application
   - Push notifications
   - Offline mode

6. **Multi-language Support**
   - Support for regional Indian languages
   - Auto-detect language preference

7. **Integration with CRM**
   - Sync with customer database
   - Link feedback to purchase history
   - Automated follow-ups

---

## Credits

### Student Developer
- **Name:** Biplov Ghosh
- **Roll Number:** MCA/10010/24
- **College:** Birla Institute of Technology, Mesra
- **Semester:** 3rd
- **Academic Year:** 2024-26

### Technologies & Libraries Used
- React.js - Facebook/Meta
- FastAPI - Sebastián Ramírez
- MongoDB - MongoDB Inc.
- Tailwind CSS - Tailwind Labs
- Shadcn UI - shadcn
- Recharts - Recharts Team

### Special Thanks
- Professor/Guide: MR. I.D. Ram
- College: Birla Institute of Technology, Mesra

---

## Conclusion

This Customer Feedback Portal demonstrates the practical application of full-stack web development, database management, and simulated AI integration. The project showcases how modern technology can be used to improve customer satisfaction in the retail industry.

The portal is fully functional with a clean, professional interface and comprehensive features suitable for a real-world business scenario. The code is well-structured, commented, and designed to be easily understood and explained during project presentations and viva examinations.

---

## Admin Credentials (For Demo)

**Username:** admin  
**Password:** admin123

---

## License

This is a college semester project and is intended for educational purposes only.

---

**Project Completion Date:** November 2025

**Version:** 1.0

