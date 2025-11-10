from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import desc
from pydantic import BaseModel
from datetime import datetime

from ...core.database import get_db
from ...models.models import NewsPost, Alert, AlertSeverity

router = APIRouter()

# Pydantic models
class NewsPostResponse(BaseModel):
    id: int
    title: str
    description: str
    content: Optional[str]
    source_url: Optional[str]
    image_url: Optional[str]
    category: Optional[str]
    is_featured: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class AlertResponse(BaseModel):
    id: int
    title: str
    message: str
    region: Optional[str]
    severity: AlertSeverity
    latitude: Optional[float]
    longitude: Optional[float]
    is_active: bool
    created_at: datetime
    
    class Config:
        from_attributes = True

class AwarenessStats(BaseModel):
    total_articles: int
    active_alerts: int
    recent_threats: int
    global_coverage: int

class QuizQuestion(BaseModel):
    id: int
    question: str
    options: List[str]
    correct_answer: int
    explanation: str
    difficulty: str

class QuizResult(BaseModel):
    score: int
    total_questions: int
    percentage: float
    passed: bool

# Static awareness content
AWARENESS_ARTICLES = [
    {
        "id": 1,
        "title": "How to Spot a Deepfake: A Complete Guide",
        "description": "Learn the telltale signs of AI-generated videos and images",
        "content": """
        Deepfakes are becoming increasingly sophisticated, but there are still ways to identify them:
        
        **Visual Inconsistencies:**
        - Unnatural eye movements or blinking patterns
        - Inconsistent lighting across the face
        - Blurred or distorted facial boundaries
        - Mismatched skin tones
        
        **Audio Clues:**
        - Robotic or unnatural speech patterns
        - Inconsistent voice quality
        - Lack of natural breathing sounds
        - Audio that doesn't match lip movements
        
        **Technical Analysis:**
        - Check metadata for manipulation signs
        - Look for compression artifacts
        - Analyze frame-by-frame for inconsistencies
        - Use AI detection tools like TrueLens
        
        **Context Verification:**
        - Cross-reference with multiple sources
        - Check the credibility of the publisher
        - Look for official statements or denials
        - Verify the timeline and location
        """,
        "category": "detection",
        "is_featured": True,
        "created_at": datetime.utcnow()
    },
    {
        "id": 2,
        "title": "AI Scams You Should Know About",
        "description": "Common AI-powered scams and how to protect yourself",
        "content": """
        AI technology is being misused for various scams:
        
        **Voice Cloning Scams:**
        - Criminals clone voices of family members
        - Used for fake emergency calls asking for money
        - Prevention: Establish code words with family
        
        **Fake Video Calls:**
        - Real-time deepfake technology in video calls
        - Used for business email compromise
        - Prevention: Verify through alternative channels
        
        **Synthetic Identity Theft:**
        - AI-generated fake profiles and documents
        - Used for loan fraud and account creation
        - Prevention: Monitor your credit reports
        
        **Investment Scams:**
        - Fake celebrity endorsements using deepfakes
        - AI-generated testimonials and reviews
        - Prevention: Research thoroughly before investing
        """,
        "category": "scams",
        "is_featured": True,
        "created_at": datetime.utcnow()
    },
    {
        "id": 3,
        "title": "Digital Safety Tips for the AI Era",
        "description": "Essential practices to stay safe in an AI-powered world",
        "content": """
        Protect yourself from AI-powered threats:
        
        **Personal Information:**
        - Limit sharing of photos and videos online
        - Be cautious with voice recordings
        - Use privacy settings on social media
        
        **Verification Practices:**
        - Always verify unusual requests through multiple channels
        - Use official contact methods for important communications
        - Be skeptical of urgent requests for money or information
        
        **Technology Tools:**
        - Use AI detection tools like TrueLens
        - Keep software and security tools updated
        - Enable two-factor authentication
        
        **Education and Awareness:**
        - Stay informed about new AI threats
        - Educate family members about deepfakes
        - Report suspected AI-generated content
        """,
        "category": "safety",
        "is_featured": False,
        "created_at": datetime.utcnow()
    }
]

QUIZ_QUESTIONS = [
    {
        "id": 1,
        "question": "What is the most common sign of a deepfake video?",
        "options": [
            "Perfect video quality",
            "Unnatural blinking patterns",
            "High resolution",
            "Clear audio"
        ],
        "correct_answer": 1,
        "explanation": "Deepfakes often struggle with natural blinking patterns, making this one of the most reliable detection methods.",
        "difficulty": "easy"
    },
    {
        "id": 2,
        "question": "Which of these is NOT a good way to verify suspicious content?",
        "options": [
            "Check multiple news sources",
            "Look for official statements",
            "Share it immediately to get opinions",
            "Use AI detection tools"
        ],
        "correct_answer": 2,
        "explanation": "Sharing suspicious content can spread misinformation. Always verify before sharing.",
        "difficulty": "easy"
    },
    {
        "id": 3,
        "question": "What should you do if you receive an urgent call asking for money from a family member?",
        "options": [
            "Send money immediately",
            "Hang up and call them back on their known number",
            "Ask for more details over the phone",
            "Transfer a small amount first"
        ],
        "correct_answer": 1,
        "explanation": "Always verify through an independent channel. Voice cloning scams are becoming common.",
        "difficulty": "medium"
    },
    {
        "id": 4,
        "question": "Which metadata field is most useful for detecting manipulated images?",
        "options": [
            "File size",
            "Creation timestamp",
            "EXIF data inconsistencies",
            "File format"
        ],
        "correct_answer": 2,
        "explanation": "EXIF data inconsistencies can reveal if an image has been edited or generated artificially.",
        "difficulty": "hard"
    },
    {
        "id": 5,
        "question": "What is the best practice when encountering potential deepfake content?",
        "options": [
            "Ignore it completely",
            "Share it with a warning",
            "Report it and don't share",
            "Comment that it's fake"
        ],
        "correct_answer": 2,
        "explanation": "Reporting helps platforms remove harmful content, and not sharing prevents its spread.",
        "difficulty": "medium"
    }
]

@router.get("/news", response_model=List[NewsPostResponse])
async def get_news_articles(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=50),
    category: Optional[str] = None,
    featured_only: bool = False,
    db: Session = Depends(get_db)
):
    """Get awareness news articles."""
    
    # For demo purposes, return static content
    # In production, this would query the database
    articles = AWARENESS_ARTICLES.copy()
    
    if category:
        articles = [a for a in articles if a.get("category") == category]
    
    if featured_only:
        articles = [a for a in articles if a.get("is_featured", False)]
    
    # Apply pagination
    articles = articles[skip:skip + limit]
    
    return [NewsPostResponse(**article) for article in articles]

@router.get("/alerts", response_model=List[AlertResponse])
async def get_active_alerts(
    skip: int = Query(0, ge=0),
    limit: int = Query(10, ge=1, le=50),
    severity: Optional[AlertSeverity] = None,
    region: Optional[str] = None,
    db: Session = Depends(get_db)
):
    """Get active security alerts."""
    
    query = db.query(Alert).filter(Alert.is_active == True)
    
    if severity:
        query = query.filter(Alert.severity == severity)
    
    if region:
        query = query.filter(Alert.region.ilike(f"%{region}%"))
    
    alerts = query.order_by(desc(Alert.created_at)).offset(skip).limit(limit).all()
    
    return alerts

@router.get("/stats", response_model=AwarenessStats)
async def get_awareness_stats(db: Session = Depends(get_db)):
    """Get awareness hub statistics."""
    
    total_articles = len(AWARENESS_ARTICLES)
    active_alerts = db.query(Alert).filter(Alert.is_active == True).count()
    
    return AwarenessStats(
        total_articles=total_articles,
        active_alerts=active_alerts,
        recent_threats=12,  # Mock data
        global_coverage=95  # Mock data
    )

@router.get("/quiz/questions", response_model=List[QuizQuestion])
async def get_quiz_questions(
    difficulty: Optional[str] = None,
    limit: int = Query(5, ge=1, le=20)
):
    """Get quiz questions for awareness testing."""
    
    questions = QUIZ_QUESTIONS.copy()
    
    if difficulty:
        questions = [q for q in questions if q.get("difficulty") == difficulty]
    
    # Limit questions
    questions = questions[:limit]
    
    return [QuizQuestion(**q) for q in questions]

@router.post("/quiz/submit", response_model=QuizResult)
async def submit_quiz(answers: List[int]):
    """Submit quiz answers and get results."""
    
    if len(answers) != len(QUIZ_QUESTIONS):
        raise HTTPException(status_code=400, detail="Invalid number of answers")
    
    correct_count = 0
    for i, answer in enumerate(answers):
        if i < len(QUIZ_QUESTIONS) and answer == QUIZ_QUESTIONS[i]["correct_answer"]:
            correct_count += 1
    
    total_questions = len(QUIZ_QUESTIONS)
    percentage = (correct_count / total_questions) * 100
    passed = percentage >= 70  # 70% passing grade
    
    return QuizResult(
        score=correct_count,
        total_questions=total_questions,
        percentage=percentage,
        passed=passed
    )

@router.get("/categories")
async def get_categories():
    """Get available article categories."""
    
    categories = list(set(article.get("category", "general") for article in AWARENESS_ARTICLES))
    
    return {
        "categories": categories,
        "total": len(categories)
    }

@router.get("/real-vs-fake")
async def get_comparison_gallery():
    """Get real vs fake comparison examples."""
    
    examples = [
        {
            "id": 1,
            "title": "Celebrity Deepfake Detection",
            "real_image": "/api/placeholder/300/300",
            "fake_image": "/api/placeholder/300/300",
            "description": "Compare authentic celebrity photo with AI-generated deepfake",
            "detection_points": [
                "Inconsistent lighting on face",
                "Unnatural eye reflection",
                "Blurred facial boundaries"
            ]
        },
        {
            "id": 2,
            "title": "Voice Cloning Example",
            "real_audio": "/api/placeholder/audio",
            "fake_audio": "/api/placeholder/audio",
            "description": "Listen to the difference between real and cloned voice",
            "detection_points": [
                "Robotic speech patterns",
                "Inconsistent tone",
                "Missing natural breathing"
            ]
        },
        {
            "id": 3,
            "title": "Video Manipulation",
            "real_video": "/api/placeholder/video",
            "fake_video": "/api/placeholder/video",
            "description": "Spot the differences in facial movements and expressions",
            "detection_points": [
                "Unnatural facial movements",
                "Inconsistent head positioning",
                "Audio-visual sync issues"
            ]
        }
    ]
    
    return {
        "examples": examples,
        "total": len(examples)
    }

@router.get("/tips")
async def get_safety_tips():
    """Get digital safety tips."""
    
    tips = [
        {
            "category": "Prevention",
            "tips": [
                "Limit sharing personal photos and videos online",
                "Use privacy settings on social media platforms",
                "Be cautious about voice recordings in public",
                "Regularly review your digital footprint"
            ]
        },
        {
            "category": "Detection",
            "tips": [
                "Look for unnatural blinking patterns in videos",
                "Check for inconsistent lighting and shadows",
                "Listen for robotic speech patterns in audio",
                "Use AI detection tools like TrueLens"
            ]
        },
        {
            "category": "Verification",
            "tips": [
                "Cross-reference with multiple reliable sources",
                "Contact people directly through known channels",
                "Check official statements and press releases",
                "Be skeptical of urgent requests for money"
            ]
        },
        {
            "category": "Response",
            "tips": [
                "Report suspicious content to platforms",
                "Don't share unverified content",
                "Educate others about deepfake awareness",
                "Stay updated on new AI threats"
            ]
        }
    ]
    
    return {
        "tips": tips,
        "last_updated": datetime.utcnow()
    }
