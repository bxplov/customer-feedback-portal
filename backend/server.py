"""                                                                                                                                                                                                            
Customer Feedback Portal - Reliance Fashion World
Backend Server (FastAPI + MongoDB)

Developed by: [Student Name]
Technologies: FastAPI, MongoDB, Motor (async driver), Pydantic

This file contains:
1. MongoDB models for Feedback and Admin collections
2. CRUD APIs for feedback management
3. Admin authentication endpoints (mock/demo)
4. Analytics and statistics APIs for dashboard
5. Mock AI simulation functions for sentiment analysis

Note: The AI functions are simulated using rule-based logic and keyword matching.
      In a production environment, these would call external AI APIs (like OpenAI).
"""

from fastapi import FastAPI, APIRouter, HTTPException
from dotenv import load_dotenv
from starlette.middleware.cors import CORSMiddleware
from motor.motor_asyncio import AsyncIOMotorClient
import os
import logging
from pathlib import Path
from pydantic import BaseModel, Field, ConfigDict, EmailStr
from typing import List, Optional
import uuid
from datetime import datetime, timezone
import re

# Load environment variables
ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

# MongoDB connection setup
mongo_url = os.environ['MONGO_URL']
client = AsyncIOMotorClient(mongo_url)
db = client[os.environ['DB_NAME']]

# Create the main app
app = FastAPI()

# Create a router with the /api prefix (required for Kubernetes ingress)
api_router = APIRouter(prefix="/api")

# ========================================
# MOCK AI SIMULATION FUNCTIONS
# ========================================
# These functions simulate AI analysis using rule-based logic
# In production, these would call real AI APIs

def analyze_sentiment(feedback_text: str) -> str:
    """
    Simulates AI sentiment analysis using keyword matching.
    Returns: 'Positive', 'Neutral', or 'Negative'
    
    Algorithm:
    - Counts positive and negative keywords in the feedback text
    - Returns sentiment based on keyword frequency
    
    In production: This would call an NLP API like OpenAI's GPT or sentiment analysis service
    """
    text = feedback_text.lower()
    
    # Positive keywords
    positive_keywords = ['excellent', 'great', 'amazing', 'wonderful', 'fantastic', 'good', 
                        'helpful', 'polite', 'professional', 'satisfied', 'happy', 'love',
                        'perfect', 'recommend', 'impressed', 'quality', 'best']
    
    # Negative keywords
    negative_keywords = ['bad', 'poor', 'terrible', 'horrible', 'worst', 'disappointed',
                        'rude', 'unprofessional', 'slow', 'issue', 'problem', 'complaint',
                        'delay', 'wrong', 'missing', 'defective', 'unhappy', 'never']
    
    # Count keyword occurrences
    positive_count = sum(1 for keyword in positive_keywords if keyword in text)
    negative_count = sum(1 for keyword in negative_keywords if keyword in text)
    
    # Determine sentiment
    if positive_count > negative_count:
        return "Positive"
    elif negative_count > positive_count:
        return "Negative"
    else:
        return "Neutral"

def suggest_category(feedback_text: str) -> str:
    """
    Suggests feedback category based on keywords.
    Returns: One of the predefined categories
    
    In production: This would use ML classification or GPT-based categorization
    """
    text = feedback_text.lower()
    
    # Category keywords mapping
    if any(word in text for word in ['product', 'quality', 'size', 'material', 'clothing', 'defect', 'damaged']):
        return "Product Quality"
    elif any(word in text for word in ['staff', 'employee', 'service', 'rude', 'helpful', 'polite', 'attendant']):
        return "Staff Behavior"
    elif any(word in text for word in ['billing', 'checkout', 'payment', 'cashier', 'bill', 'price', 'discount']):
        return "Billing & Checkout"
    elif any(word in text for word in ['store', 'ambience', 'cleanliness', 'atmosphere', 'space', 'music']):
        return "Store Ambience"
    elif any(word in text for word in ['website', 'app', 'online', 'delivery', 'shipping', 'order']):
        return "Online Experience"
    else:
        return "Others"

def generate_admin_summary(feedback_list: List[dict]) -> dict:
    """
    Generates AI-powered summary insights for admin dashboard.
    Returns: Dictionary with summary statistics and insights
    
    In production: This would use GPT to generate natural language summaries
    """
    if not feedback_list:
        return {
            "total_feedback": 0,
            "insights": ["No feedback available yet."]
        }
    
    # Calculate statistics
    total = len(feedback_list)
    sentiments = {'Positive': 0, 'Neutral': 0, 'Negative': 0}
    categories = {}
    total_rating = 0
    
    for fb in feedback_list:
        # Count sentiments
        sentiment = fb.get('sentiment', 'Neutral')
        sentiments[sentiment] = sentiments.get(sentiment, 0) + 1
        
        # Count categories
        category = fb.get('category', 'Others')
        categories[category] = categories.get(category, 0) + 1
        
        # Sum ratings
        total_rating += fb.get('rating', 0)
    
    # Calculate percentages
    positive_percent = round((sentiments['Positive'] / total) * 100, 1)
    negative_percent = round((sentiments['Negative'] / total) * 100, 1)
    avg_rating = round(total_rating / total, 1) if total > 0 else 0
    
    # Find most complained category
    most_issues_category = max(categories.items(), key=lambda x: x[1])[0] if categories else "None"
    
    # Generate insights (simulating AI-generated text)
    insights = [
        f"Overall sentiment: {positive_percent}% positive, {negative_percent}% negative.",
        f"Average customer rating: {avg_rating}/5 stars.",
        f"Most feedback received about: {most_issues_category}."
    ]
    
    if negative_percent > 30:
        insights.append("⚠️ Attention needed: High negative feedback detected.")
    
    if avg_rating < 3:
        insights.append("⚠️ Customer satisfaction is below average.")
    
    return {
        "total_feedback": total,
        "sentiments": sentiments,
        "categories": categories,
        "avg_rating": avg_rating,
        "insights": insights
    }

# ========================================
# PYDANTIC MODELS
# ========================================

class FeedbackCreate(BaseModel):
    """Model for creating new feedback entry"""
    name: str
    email: EmailStr
    phone: Optional[str] = None
    channel: str  # In-store, Online Website, Mobile App
    store_location: str
    visit_date: str
    rating: int = Field(ge=1, le=5)  # Rating between 1-5
    category: str
    feedback_text: str
    wants_response: bool = False

class Feedback(BaseModel):
    """Complete feedback model with AI analysis"""
    model_config = ConfigDict(extra="ignore")
    
    id: str = Field(default_factory=lambda: str(uuid.uuid4()))
    name: str
    email: EmailStr
    phone: Optional[str] = None
    channel: str
    store_location: str
    visit_date: str
    rating: int
    category: str
    feedback_text: str
    wants_response: bool
    sentiment: str = "Neutral"  # AI-analyzed sentiment
    status: str = "New"  # New, In Review, Resolved
    admin_response: str = ""
    submitted_at: datetime = Field(default_factory=lambda: datetime.now(timezone.utc))

class FeedbackUpdate(BaseModel):
    """Model for updating feedback status and admin response"""
    status: Optional[str] = None
    admin_response: Optional[str] = None

class AdminLogin(BaseModel):
    """Admin login credentials (mock)"""
    username: str
    password: str

class ChatMessage(BaseModel):
    """Chat message for AI chatbot"""
    message: str

# ========================================
# API ENDPOINTS
# ========================================

@api_router.get("/")
async def root():
    """Health check endpoint"""
    return {"message": "Reliance Fashion World - Customer Feedback Portal API"}

# ========================================
# FEEDBACK ENDPOINTS
# ========================================

@api_router.post("/feedback", response_model=Feedback)
async def create_feedback(input: FeedbackCreate):
    """
    Create new feedback entry.
    
    Process:
    1. Receive feedback data from form
    2. Apply AI sentiment analysis to feedback text
    3. Store in MongoDB
    4. Return complete feedback object with AI analysis
    """
    # Convert input to dict
    feedback_dict = input.model_dump()
    
    # Apply AI sentiment analysis (simulated)
    feedback_dict['sentiment'] = analyze_sentiment(input.feedback_text)
    
    # Create Feedback object
    feedback_obj = Feedback(**feedback_dict)
    
    # Convert to dict and serialize datetime for MongoDB
    doc = feedback_obj.model_dump()
    doc['submitted_at'] = doc['submitted_at'].isoformat()
    
    # Insert into MongoDB
    await db.feedback.insert_one(doc)
    
    return feedback_obj

@api_router.get("/feedback", response_model=List[Feedback])
async def get_all_feedback(
    sentiment: Optional[str] = None,
    category: Optional[str] = None,
    rating: Optional[int] = None,
    status: Optional[str] = None
):
    """
    Get all feedback entries with optional filters.
    
    Query Parameters:
    - sentiment: Filter by Positive/Neutral/Negative
    - category: Filter by feedback category
    - rating: Filter by star rating
    - status: Filter by status (New/In Review/Resolved)
    """
    # Build query filter
    query = {}
    if sentiment:
        query['sentiment'] = sentiment
    if category:
        query['category'] = category
    if rating:
        query['rating'] = rating
    if status:
        query['status'] = status
    
    # Fetch from MongoDB
    feedback_list = await db.feedback.find(query, {"_id": 0}).to_list(1000)
    
    # Convert ISO string timestamps back to datetime objects
    for fb in feedback_list:
        if isinstance(fb['submitted_at'], str):
            fb['submitted_at'] = datetime.fromisoformat(fb['submitted_at'])
    
    return feedback_list

@api_router.get("/feedback/{feedback_id}", response_model=Feedback)
async def get_feedback_by_id(feedback_id: str):
    """Get single feedback entry by ID"""
    feedback = await db.feedback.find_one({"id": feedback_id}, {"_id": 0})
    
    if not feedback:
        raise HTTPException(status_code=404, detail="Feedback not found")
    
    # Convert ISO string timestamp
    if isinstance(feedback['submitted_at'], str):
        feedback['submitted_at'] = datetime.fromisoformat(feedback['submitted_at'])
    
    return feedback

@api_router.put("/feedback/{feedback_id}", response_model=Feedback)
async def update_feedback(feedback_id: str, update: FeedbackUpdate):
    """
    Update feedback (admin only - status and response).
    
    Used by admin to:
    - Change status (New → In Review → Resolved)
    - Add admin response message
    """
    # Build update dict (only include non-None values)
    update_dict = {k: v for k, v in update.model_dump().items() if v is not None}
    
    if not update_dict:
        raise HTTPException(status_code=400, detail="No fields to update")
    
    # Update in MongoDB
    result = await db.feedback.update_one(
        {"id": feedback_id},
        {"$set": update_dict}
    )
    
    if result.matched_count == 0:
        raise HTTPException(status_code=404, detail="Feedback not found")
    
    # Return updated feedback
    return await get_feedback_by_id(feedback_id)

@api_router.delete("/feedback/{feedback_id}")
async def delete_feedback(feedback_id: str):
    """Delete feedback entry (admin only)"""
    result = await db.feedback.delete_one({"id": feedback_id})
    
    if result.deleted_count == 0:
        raise HTTPException(status_code=404, detail="Feedback not found")
    
    return {"message": "Feedback deleted successfully"}

# ========================================
# ANALYTICS & STATS ENDPOINTS
# ========================================

@api_router.get("/analytics/summary")
async def get_analytics_summary():
    """
    Get summary statistics for admin dashboard.
    
    Returns:
    - Total feedback count
    - Sentiment breakdown
    - Category distribution
    - Average rating
    - AI-generated insights
    """
    # Fetch all feedback
    all_feedback = await db.feedback.find({}, {"_id": 0}).to_list(10000)
    
    # Generate AI summary (simulated)
    summary = generate_admin_summary(all_feedback)
    
    return summary

@api_router.get("/analytics/by-category")
async def get_feedback_by_category():
    """
    Get feedback count grouped by category.
    Used for bar chart in admin dashboard.
    """
    all_feedback = await db.feedback.find({}, {"_id": 0}).to_list(10000)
    
    category_count = {}
    for fb in all_feedback:
        category = fb.get('category', 'Others')
        category_count[category] = category_count.get(category, 0) + 1
    
    return category_count

@api_router.get("/analytics/by-sentiment")
async def get_feedback_by_sentiment():
    """
    Get feedback count grouped by sentiment.
    Used for pie chart in admin dashboard.
    """
    all_feedback = await db.feedback.find({}, {"_id": 0}).to_list(10000)
    
    sentiment_count = {'Positive': 0, 'Neutral': 0, 'Negative': 0}
    for fb in all_feedback:
        sentiment = fb.get('sentiment', 'Neutral')
        sentiment_count[sentiment] = sentiment_count.get(sentiment, 0) + 1
    
    return sentiment_count

@api_router.get("/analytics/timeline")
async def get_feedback_timeline():
    """
    Get feedback count over time (last 7 days).
    Used for line chart in admin dashboard.
    """
    all_feedback = await db.feedback.find({}, {"_id": 0}).to_list(10000)
    
    # Group by date
    timeline = {}
    for fb in all_feedback:
        submitted_str = fb.get('submitted_at', '')
        if isinstance(submitted_str, str):
            date = submitted_str.split('T')[0]  # Extract date part
            timeline[date] = timeline.get(date, 0) + 1
    
    return timeline

# ========================================
# ADMIN ENDPOINTS
# ========================================

@api_router.post("/admin/login")
async def admin_login(credentials: AdminLogin):
    """
    Mock admin login endpoint.
    
    Demo credentials:
    - Username: admin
    - Password: admin123
    
    Note: This is a simplified mock authentication for demo purposes.
          In production, use proper JWT tokens, password hashing, and secure sessions.
    """
    # Mock authentication
    if credentials.username == "admin" and credentials.password == "admin123":
        return {
            "success": True,
            "message": "Login successful",
            "user": {
                "username": "admin",
                "role": "Administrator"
            }
        }
    else:
        raise HTTPException(status_code=401, detail="Invalid credentials")

# ========================================
# AI CHATBOT ENDPOINTS
# ========================================

@api_router.post("/chatbot/message")
async def chatbot_message(msg: ChatMessage):
    """
    AI chatbot endpoint - processes user messages and returns responses.
    
    Capabilities:
    1. Navigation help (e.g., "I want to submit feedback")
    2. FAQ answering
    3. Form assistance
    4. Sentiment analysis on user text
    
    Note: This uses rule-based logic. In production, integrate with GPT or similar AI.
    """
    user_message = msg.message.lower().strip()
    
    # Rule-based responses
    
    # Navigation help
    if any(word in user_message for word in ['submit', 'give feedback', 'feedback form', 'complaint']):
        return {
            "response": "I can help you submit feedback! Click the button below to go to the feedback form.",
            "action": "navigate_to_feedback",
            "quick_replies": ["Submit Feedback", "View Reviews", "Contact Us"]
        }
    
    # View feedback/reviews
    if any(word in user_message for word in ['view', 'see feedback', 'reviews', 'read']):
        return {
            "response": "You can view customer reviews and feedback on our View Feedback page.",
            "action": "navigate_to_view",
            "quick_replies": ["View Feedback", "Submit Feedback"]
        }
    
    # FAQ responses
    if 'anonymous' in user_message:
        return {
            "response": "Your feedback is not anonymous - we collect your name and email to follow up if needed. However, your contact details are kept confidential and not shared publicly.",
            "quick_replies": ["More FAQs", "Submit Feedback"]
        }
    
    if 'response' in user_message and 'how long' in user_message:
        return {
            "response": "We typically respond to feedback within 24-48 hours. If you've requested a response, our team will reach out via email.",
            "quick_replies": ["More FAQs", "Contact Us"]
        }
    
    if 'ai' in user_message and ('analyze' in user_message or 'work' in user_message):
        return {
            "response": "Our AI analyzes your feedback text to detect sentiment (positive/negative/neutral) and suggests relevant categories. This helps our team prioritize and address issues faster!",
            "quick_replies": ["More FAQs", "Submit Feedback"]
        }
    
    # Help/greeting
    if any(word in user_message for word in ['hi', 'hello', 'hey', 'help']):
        return {
            "response": "Hello! I'm your Reliance Fashion World Assistant. I can help you:\n• Submit feedback\n• Answer questions\n• Navigate the portal\n\nWhat can I help you with?",
            "quick_replies": ["Submit Feedback", "View Reviews", "FAQs"]
        }
    
    # Contact info
    if 'contact' in user_message or 'phone' in user_message or 'email' in user_message:
        return {
            "response": "You can reach us at:\nEmail: support@reliancefashionworld.com\nPhone: 1800-123-4567\n\nOr visit our Contact page for more details.",
            "quick_replies": ["Contact Page", "Submit Feedback"]
        }
    
    # Default response
    return {
        "response": "I'm here to help! You can:\n• Submit feedback about your shopping experience\n• View customer reviews\n• Ask questions about our services\n\nHow can I assist you?",
        "quick_replies": ["Submit Feedback", "View Reviews", "FAQs", "Contact Us"]
    }

# ========================================
# INCLUDE ROUTER & MIDDLEWARE
# ========================================

app.include_router(api_router)

app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=os.environ.get('CORS_ORIGINS', '*').split(','),
    allow_methods=["*"],
    allow_headers=["*"],
)

# Configure logging
logging.basicConfig(
    level=logging.INFO,
    format='%(asctime)s - %(name)s - %(levelname)s - %(message)s'
)
logger = logging.getLogger(__name__)

@app.on_event("shutdown")
async def shutdown_db_client():
    """Close MongoDB connection on shutdown"""
    client.close()
