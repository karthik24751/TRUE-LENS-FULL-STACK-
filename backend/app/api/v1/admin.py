from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy.orm import Session
from sqlalchemy import func, desc
from pydantic import BaseModel
from datetime import datetime, timedelta

from ...core.database import get_db
from ...core.security import get_current_admin_user
from ...models.models import User, MediaAnalysis, Alert, NewsPost, SystemStats, MediaType, Verdict, AlertSeverity

router = APIRouter()

# Pydantic models
class AdminStats(BaseModel):
    total_users: int
    total_analyses: int
    total_fake_detected: int
    total_real_detected: int
    avg_confidence_score: float
    analyses_today: int
    new_users_today: int
    active_alerts: int

class UserStats(BaseModel):
    id: int
    name: str
    email: str
    role: str
    total_analyses: int
    avg_confidence: float
    last_activity: Optional[datetime]
    is_active: bool

class AnalysisStats(BaseModel):
    media_type: str
    total_count: int
    fake_count: int
    real_count: int
    avg_confidence: float
    avg_processing_time: float

class TrendData(BaseModel):
    date: str
    analyses_count: int
    fake_count: int
    real_count: int
    avg_confidence: float

class AlertCreate(BaseModel):
    title: str
    message: str
    region: Optional[str] = None
    severity: AlertSeverity = AlertSeverity.MEDIUM
    latitude: Optional[float] = None
    longitude: Optional[float] = None

class NewsPostCreate(BaseModel):
    title: str
    description: str
    content: Optional[str] = None
    source_url: Optional[str] = None
    image_url: Optional[str] = None
    category: Optional[str] = None
    is_featured: bool = False

@router.get("/stats", response_model=AdminStats)
async def get_admin_stats(
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Get comprehensive admin statistics."""
    
    # Basic counts
    total_users = db.query(User).count()
    total_analyses = db.query(MediaAnalysis).count()
    
    # Verdict counts
    fake_count = db.query(MediaAnalysis).filter(
        MediaAnalysis.verdict == Verdict.AI_GENERATED
    ).count()
    
    real_count = db.query(MediaAnalysis).filter(
        MediaAnalysis.verdict == Verdict.REAL
    ).count()
    
    # Average confidence score
    avg_confidence_result = db.query(func.avg(MediaAnalysis.confidence_score)).filter(
        MediaAnalysis.confidence_score.isnot(None)
    ).scalar()
    avg_confidence_score = float(avg_confidence_result) if avg_confidence_result else 0.0
    
    # Today's statistics
    today = datetime.utcnow().date()
    analyses_today = db.query(MediaAnalysis).filter(
        func.date(MediaAnalysis.created_at) == today
    ).count()
    
    new_users_today = db.query(User).filter(
        func.date(User.created_at) == today
    ).count()
    
    # Active alerts
    active_alerts = db.query(Alert).filter(Alert.is_active == True).count()
    
    return AdminStats(
        total_users=total_users,
        total_analyses=total_analyses,
        total_fake_detected=fake_count,
        total_real_detected=real_count,
        avg_confidence_score=avg_confidence_score,
        analyses_today=analyses_today,
        new_users_today=new_users_today,
        active_alerts=active_alerts
    )

@router.get("/users", response_model=List[UserStats])
async def get_user_stats(
    skip: int = Query(0, ge=0),
    limit: int = Query(50, ge=1, le=100),
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Get user statistics for admin dashboard."""
    
    # Get users with their analysis stats
    users_query = db.query(User).offset(skip).limit(limit).all()
    
    user_stats = []
    for user in users_query:
        # Get user's analysis stats
        user_analyses = db.query(MediaAnalysis).filter(MediaAnalysis.user_id == user.id)
        
        total_analyses = user_analyses.count()
        
        avg_confidence_result = user_analyses.filter(
            MediaAnalysis.confidence_score.isnot(None)
        ).with_entities(func.avg(MediaAnalysis.confidence_score)).scalar()
        
        avg_confidence = float(avg_confidence_result) if avg_confidence_result else 0.0
        
        # Last activity
        last_analysis = user_analyses.order_by(desc(MediaAnalysis.created_at)).first()
        last_activity = last_analysis.created_at if last_analysis else user.created_at
        
        user_stats.append(UserStats(
            id=user.id,
            name=user.name,
            email=user.email,
            role=user.role.value,
            total_analyses=total_analyses,
            avg_confidence=avg_confidence,
            last_activity=last_activity,
            is_active=user.is_active
        ))
    
    return user_stats

@router.get("/analyses", response_model=List[AnalysisStats])
async def get_analysis_stats(
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Get analysis statistics by media type."""
    
    stats = []
    
    for media_type in MediaType:
        analyses = db.query(MediaAnalysis).filter(MediaAnalysis.media_type == media_type)
        
        total_count = analyses.count()
        
        if total_count == 0:
            continue
        
        fake_count = analyses.filter(MediaAnalysis.verdict == Verdict.AI_GENERATED).count()
        real_count = analyses.filter(MediaAnalysis.verdict == Verdict.REAL).count()
        
        # Average confidence
        avg_confidence_result = analyses.filter(
            MediaAnalysis.confidence_score.isnot(None)
        ).with_entities(func.avg(MediaAnalysis.confidence_score)).scalar()
        avg_confidence = float(avg_confidence_result) if avg_confidence_result else 0.0
        
        # Average processing time
        avg_time_result = analyses.filter(
            MediaAnalysis.processing_time.isnot(None)
        ).with_entities(func.avg(MediaAnalysis.processing_time)).scalar()
        avg_processing_time = float(avg_time_result) if avg_time_result else 0.0
        
        stats.append(AnalysisStats(
            media_type=media_type.value,
            total_count=total_count,
            fake_count=fake_count,
            real_count=real_count,
            avg_confidence=avg_confidence,
            avg_processing_time=avg_processing_time
        ))
    
    return stats

@router.get("/trends", response_model=List[TrendData])
async def get_trend_data(
    days: int = Query(30, ge=1, le=365),
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Get trend data for the specified number of days."""
    
    end_date = datetime.utcnow().date()
    start_date = end_date - timedelta(days=days)
    
    trends = []
    
    for i in range(days):
        current_date = start_date + timedelta(days=i)
        
        # Get analyses for this date
        day_analyses = db.query(MediaAnalysis).filter(
            func.date(MediaAnalysis.created_at) == current_date
        )
        
        analyses_count = day_analyses.count()
        
        if analyses_count == 0:
            trends.append(TrendData(
                date=current_date.isoformat(),
                analyses_count=0,
                fake_count=0,
                real_count=0,
                avg_confidence=0.0
            ))
            continue
        
        fake_count = day_analyses.filter(MediaAnalysis.verdict == Verdict.AI_GENERATED).count()
        real_count = day_analyses.filter(MediaAnalysis.verdict == Verdict.REAL).count()
        
        avg_confidence_result = day_analyses.filter(
            MediaAnalysis.confidence_score.isnot(None)
        ).with_entities(func.avg(MediaAnalysis.confidence_score)).scalar()
        avg_confidence = float(avg_confidence_result) if avg_confidence_result else 0.0
        
        trends.append(TrendData(
            date=current_date.isoformat(),
            analyses_count=analyses_count,
            fake_count=fake_count,
            real_count=real_count,
            avg_confidence=avg_confidence
        ))
    
    return trends

@router.post("/alerts")
async def create_alert(
    alert_data: AlertCreate,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Create a new security alert."""
    
    alert = Alert(
        title=alert_data.title,
        message=alert_data.message,
        region=alert_data.region,
        severity=alert_data.severity,
        latitude=alert_data.latitude,
        longitude=alert_data.longitude,
        is_active=True
    )
    
    db.add(alert)
    db.commit()
    db.refresh(alert)
    
    return {"message": "Alert created successfully", "alert_id": alert.id}

@router.put("/alerts/{alert_id}/deactivate")
async def deactivate_alert(
    alert_id: int,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Deactivate an alert."""
    
    alert = db.query(Alert).filter(Alert.id == alert_id).first()
    
    if not alert:
        raise HTTPException(status_code=404, detail="Alert not found")
    
    alert.is_active = False
    db.commit()
    
    return {"message": "Alert deactivated successfully"}

@router.post("/news")
async def create_news_post(
    news_data: NewsPostCreate,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Create a new news post."""
    
    news_post = NewsPost(
        title=news_data.title,
        description=news_data.description,
        content=news_data.content,
        source_url=news_data.source_url,
        image_url=news_data.image_url,
        category=news_data.category,
        is_featured=news_data.is_featured
    )
    
    db.add(news_post)
    db.commit()
    db.refresh(news_post)
    
    return {"message": "News post created successfully", "post_id": news_post.id}

@router.get("/system-health")
async def get_system_health(
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Get system health metrics."""
    
    # Database connection test
    try:
        db.execute("SELECT 1")
        db_status = "healthy"
    except Exception as e:
        db_status = f"error: {str(e)}"
    
    # Recent analysis performance
    recent_analyses = db.query(MediaAnalysis).filter(
        MediaAnalysis.created_at >= datetime.utcnow() - timedelta(hours=24),
        MediaAnalysis.processing_time.isnot(None)
    ).all()
    
    if recent_analyses:
        avg_processing_time = sum(a.processing_time for a in recent_analyses) / len(recent_analyses)
        max_processing_time = max(a.processing_time for a in recent_analyses)
    else:
        avg_processing_time = 0.0
        max_processing_time = 0.0
    
    # Error rate
    total_recent = db.query(MediaAnalysis).filter(
        MediaAnalysis.created_at >= datetime.utcnow() - timedelta(hours=24)
    ).count()
    
    failed_recent = db.query(MediaAnalysis).filter(
        MediaAnalysis.created_at >= datetime.utcnow() - timedelta(hours=24),
        MediaAnalysis.error_message.isnot(None)
    ).count()
    
    error_rate = (failed_recent / total_recent * 100) if total_recent > 0 else 0.0
    
    return {
        "database_status": db_status,
        "avg_processing_time": avg_processing_time,
        "max_processing_time": max_processing_time,
        "error_rate": error_rate,
        "total_analyses_24h": total_recent,
        "failed_analyses_24h": failed_recent,
        "timestamp": datetime.utcnow()
    }

@router.put("/users/{user_id}/toggle-status")
async def toggle_user_status(
    user_id: int,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Toggle user active status."""
    
    user = db.query(User).filter(User.id == user_id).first()
    
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    
    if user.id == current_admin.id:
        raise HTTPException(status_code=400, detail="Cannot modify your own status")
    
    user.is_active = not user.is_active
    db.commit()
    
    status = "activated" if user.is_active else "deactivated"
    return {"message": f"User {status} successfully"}

@router.delete("/analyses/{analysis_id}")
async def delete_analysis(
    analysis_id: int,
    current_admin: User = Depends(get_current_admin_user),
    db: Session = Depends(get_db)
):
    """Delete an analysis (admin only)."""
    
    analysis = db.query(MediaAnalysis).filter(MediaAnalysis.id == analysis_id).first()
    
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")
    
    # Delete associated reports first
    db.query(Report).filter(Report.media_id == analysis_id).delete()
    
    # Delete the analysis
    db.delete(analysis)
    db.commit()
    
    # Clean up file
    try:
        import os
        if os.path.exists(analysis.file_path):
            os.remove(analysis.file_path)
    except Exception:
        pass  # File cleanup is not critical
    
    return {"message": "Analysis deleted successfully"}
