"""
Seed Script to populate sample feedback data
This adds demo data for testing and demonstration purposes
"""

import sys
import os
sys.path.append('/app/backend')

from motor.motor_asyncio import AsyncIOMotorClient
from datetime import datetime, timezone, timedelta
import asyncio
import random

# MongoDB connection
mongo_url = "mongodb://localhost:27017"
client = AsyncIOMotorClient(mongo_url)
db = client['reliance_feedback_portal']

# Sample feedback data
sample_feedback = [
    {
        "name": "Priya Sharma",
        "email": "priya.sharma@example.com",
        "phone": "+91 98765 43210",
        "channel": "In-store",
        "store_location": "Mumbai",
        "visit_date": "2025-01-15",
        "rating": 5,
        "category": "Staff Behavior",
        "feedback_text": "The staff at the Bandra store were extremely helpful and polite. They helped me find the perfect outfit for my wedding. Special thanks to Rajesh for his excellent service!",
        "wants_response": False,
        "sentiment": "Positive",
        "status": "Resolved",
        "admin_response": "Thank you for your kind words! We've shared your feedback with Rajesh and the team."
    },
    {
        "name": "Amit Kumar",
        "email": "amit.k@example.com",
        "phone": "+91 98123 45678",
        "channel": "Online Website",
        "store_location": "Online",
        "visit_date": "2025-01-20",
        "rating": 4,
        "category": "Online Experience",
        "feedback_text": "Good collection of products online. Delivery was on time. However, the packaging could be better. The box was slightly damaged when it arrived.",
        "wants_response": True,
        "sentiment": "Positive",
        "status": "In Review",
        "admin_response": ""
    },
    {
        "name": "Sneha Patel",
        "email": "sneha.patel@example.com",
        "phone": "+91 91234 56789",
        "channel": "In-store",
        "store_location": "Ahmedabad",
        "visit_date": "2025-01-18",
        "rating": 2,
        "category": "Billing & Checkout",
        "feedback_text": "Very disappointed with the billing experience. Had to wait for 30 minutes in the queue. Only 2 counters were open despite the store being crowded. This needs immediate attention.",
        "wants_response": True,
        "sentiment": "Negative",
        "status": "New",
        "admin_response": ""
    },
    {
        "name": "Rahul Verma",
        "email": "rahul.v@example.com",
        "phone": "",
        "channel": "Mobile App",
        "store_location": "Online",
        "visit_date": "2025-01-22",
        "rating": 5,
        "category": "Online Experience",
        "feedback_text": "Absolutely love the mobile app! Super smooth and easy to navigate. The AR try-on feature is amazing. Ordered 3 shirts and all fit perfectly.",
        "wants_response": False,
        "sentiment": "Positive",
        "status": "Resolved",
        "admin_response": "We're thrilled you enjoyed the AR feature! Happy shopping!"
    },
    {
        "name": "Meera Iyer",
        "email": "meera.iyer@example.com",
        "phone": "+91 98887 77665",
        "channel": "In-store",
        "store_location": "Bangalore",
        "visit_date": "2025-01-19",
        "rating": 3,
        "category": "Product Quality",
        "feedback_text": "The jeans I bought have good design but the stitching came loose after just one wash. Expected better quality for the price. Please check quality control.",
        "wants_response": True,
        "sentiment": "Neutral",
        "status": "In Review",
        "admin_response": ""
    },
    {
        "name": "Vikram Singh",
        "email": "vikram.singh@example.com",
        "phone": "+91 99998 88877",
        "channel": "In-store",
        "store_location": "Delhi",
        "visit_date": "2025-01-21",
        "rating": 5,
        "category": "Store Ambience",
        "feedback_text": "The Saket store has been beautifully renovated! Great lighting, spacious trial rooms, and nice music. Shopping here is now a pleasant experience.",
        "wants_response": False,
        "sentiment": "Positive",
        "status": "Resolved",
        "admin_response": "Thank you! We're glad you loved the new store design."
    },
    {
        "name": "Anjali Reddy",
        "email": "anjali.r@example.com",
        "phone": "+91 97766 55443",
        "channel": "In-store",
        "store_location": "Hyderabad",
        "visit_date": "2025-01-17",
        "rating": 1,
        "category": "Staff Behavior",
        "feedback_text": "Extremely rude staff. When I asked for help, the sales person ignored me and was busy on their phone. Very unprofessional behavior. Will think twice before visiting again.",
        "wants_response": True,
        "sentiment": "Negative",
        "status": "New",
        "admin_response": ""
    },
    {
        "name": "Karan Malhotra",
        "email": "karan.m@example.com",
        "phone": "+91 98112 23344",
        "channel": "In-store",
        "store_location": "Mumbai",
        "visit_date": "2025-01-23",
        "rating": 4,
        "category": "Product Quality",
        "feedback_text": "Great variety of ethnic wear. Bought a kurta for my brother's wedding. Quality is good and the price was reasonable. Only issue was limited size availability.",
        "wants_response": False,
        "sentiment": "Positive",
        "status": "New",
        "admin_response": ""
    },
    {
        "name": "Divya Nair",
        "email": "divya.nair@example.com",
        "phone": "+91 99887 76655",
        "channel": "Online Website",
        "store_location": "Online",
        "visit_date": "2025-01-20",
        "rating": 3,
        "category": "Online Experience",
        "feedback_text": "Ordered a dress online but received the wrong color. The return process was smooth though. Customer care was responsive and processed my refund quickly.",
        "wants_response": False,
        "sentiment": "Neutral",
        "status": "Resolved",
        "admin_response": ""
    },
    {
        "name": "Sanjay Gupta",
        "email": "sanjay.g@example.com",
        "phone": "+91 98765 11223",
        "channel": "In-store",
        "store_location": "Delhi",
        "visit_date": "2025-01-16",
        "rating": 5,
        "category": "Others",
        "feedback_text": "Impressed with the discount offers during the sale. Got amazing deals on winter collection. The staff was also very helpful in finding the right sizes. Will definitely shop again!",
        "wants_response": False,
        "sentiment": "Positive",
        "status": "Resolved",
        "admin_response": "Thank you for being a valued customer!"
    }
]

async def seed_database():
    """Insert sample feedback into database"""
    try:
        # Clear existing feedback
        await db.feedback.delete_many({})
        print("Cleared existing feedback")
        
        # Add sample feedback
        for idx, feedback in enumerate(sample_feedback):
            # Generate unique ID
            import uuid
            feedback['id'] = str(uuid.uuid4())
            
            # Set submitted_at with varying dates (last 7 days)
            days_ago = random.randint(0, 7)
            feedback['submitted_at'] = (datetime.now(timezone.utc) - timedelta(days=days_ago)).isoformat()
            
            # Insert into database
            await db.feedback.insert_one(feedback)
            print(f"✓ Added feedback from {feedback['name']}")
        
        print(f"\n✅ Successfully seeded {len(sample_feedback)} feedback entries!")
        
        # Print summary
        total = await db.feedback.count_documents({})
        positive = await db.feedback.count_documents({"sentiment": "Positive"})
        negative = await db.feedback.count_documents({"sentiment": "Negative"})
        neutral = await db.feedback.count_documents({"sentiment": "Neutral"})
        
        print(f"\nSummary:")
        print(f"Total Feedback: {total}")
        print(f"Positive: {positive}")
        print(f"Negative: {negative}")
        print(f"Neutral: {neutral}")
        
    except Exception as e:
        print(f"❌ Error seeding database: {e}")
    finally:
        client.close()

# Run the seed script
if __name__ == "__main__":
    asyncio.run(seed_database())
