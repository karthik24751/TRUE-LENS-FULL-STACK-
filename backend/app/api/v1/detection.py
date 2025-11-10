import os
import hashlib
import aiofiles
from typing import List, Optional
from fastapi import APIRouter, Depends, HTTPException, UploadFile, File, Form, BackgroundTasks
from sqlalchemy.orm import Session
from pydantic import BaseModel
import httpx
import json

from ...core.database import get_db
from ...core.security import get_current_active_user
from ...core.config import settings
from ...core.exceptions import FileProcessingError, MLEngineError
from ...models.models import User, MediaAnalysis, MediaType, Verdict

router = APIRouter()

# Pydantic models
class DetectionResult(BaseModel):
    analysis_id: int
    confidence_score: float
    verdict: Verdict
    result_details: dict
    metadata: dict
    processing_time: float

class DetectionResponse(BaseModel):
    analysis_id: int
    status: str
    message: str

class AnalysisStatus(BaseModel):
    analysis_id: int
    is_processing: bool
    is_completed: bool
    confidence_score: Optional[float]
    verdict: Optional[Verdict]
    error_message: Optional[str]

# Helper functions
def get_file_hash(file_content: bytes) -> str:
    """Generate SHA-256 hash of file content."""
    return hashlib.sha256(file_content).hexdigest()

def get_media_type(filename: str) -> MediaType:
    """Determine media type from filename."""
    ext = filename.lower().split('.')[-1]
    
    image_exts = ['jpg', 'jpeg', 'png', 'gif', 'bmp', 'webp', 'tiff']
    video_exts = ['mp4', 'avi', 'mov', 'wmv', 'flv', 'webm', 'mkv']
    audio_exts = ['mp3', 'wav', 'flac', 'aac', 'ogg', 'm4a']
    
    if ext in image_exts:
        return MediaType.IMAGE
    elif ext in video_exts:
        return MediaType.VIDEO
    elif ext in audio_exts:
        return MediaType.AUDIO
    else:
        raise FileProcessingError(f"Unsupported file type: {ext}")

async def save_uploaded_file(file: UploadFile, file_hash: str) -> str:
    """Save uploaded file to disk."""
    file_ext = file.filename.split('.')[-1]
    file_path = os.path.join(settings.UPLOAD_DIR, f"{file_hash}.{file_ext}")
    
    async with aiofiles.open(file_path, 'wb') as f:
        content = await file.read()
        await f.write(content)
    
    return file_path

async def call_ml_engine(file_path: str, media_type: MediaType, analysis_id: int):
    """Call ML engine for analysis."""
    try:
        async with httpx.AsyncClient(timeout=300.0) as client:
            with open(file_path, 'rb') as f:
                files = {'file': (os.path.basename(file_path), f, 'application/octet-stream')}
                data = {
                    'media_type': media_type.value,
                    'analysis_id': analysis_id
                }
                
                response = await client.post(
                    f"{settings.ML_ENGINE_URL}/analyze",
                    files=files,
                    data=data
                )
                
                if response.status_code != 200:
                    raise MLEngineError(f"ML engine error: {response.text}")
                
                return response.json()
                
    except httpx.RequestError as e:
        raise MLEngineError(f"Failed to connect to ML engine: {str(e)}")

async def process_analysis(analysis_id: int, file_path: str, media_type: MediaType, db: Session):
    """Background task to process file analysis."""
    analysis = db.query(MediaAnalysis).filter(MediaAnalysis.id == analysis_id).first()
    
    try:
        # Call ML engine
        result = await call_ml_engine(file_path, media_type, analysis_id)
        
        # Update analysis with results
        analysis.confidence_score = result.get('confidence_score', 0.0)
        analysis.verdict = Verdict(result.get('verdict', 'possibly_ai'))
        analysis.result_json = result.get('details', {})
        analysis.metadata_json = result.get('metadata', {})
        analysis.processing_time = result.get('processing_time', 0.0)
        analysis.is_processing = False
        analysis.is_completed = True
        
        db.commit()
        
    except Exception as e:
        # Update analysis with error
        analysis.is_processing = False
        analysis.is_completed = False
        analysis.error_message = str(e)
        db.commit()

@router.post("/image", response_model=DetectionResponse)
async def detect_image(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Detect AI-generated content in images."""
    
    # Validate file size
    if file.size > settings.MAX_FILE_SIZE:
        raise FileProcessingError("File size exceeds maximum limit")
    
    # Read file content
    content = await file.read()
    file_hash = get_file_hash(content)
    
    # Check for duplicate analysis
    existing_analysis = db.query(MediaAnalysis).filter(
        MediaAnalysis.file_hash == file_hash,
        MediaAnalysis.user_id == current_user.id
    ).first()
    
    if existing_analysis and existing_analysis.is_completed:
        return DetectionResponse(
            analysis_id=existing_analysis.id,
            status="completed",
            message="Analysis already exists for this file"
        )
    
    # Reset file pointer
    await file.seek(0)
    
    # Save file
    file_path = await save_uploaded_file(file, file_hash)
    
    # Create analysis record
    analysis = MediaAnalysis(
        user_id=current_user.id,
        file_path=file_path,
        original_filename=file.filename,
        file_hash=file_hash,
        file_size=file.size,
        media_type=MediaType.IMAGE,
        is_processing=True
    )
    
    db.add(analysis)
    db.commit()
    db.refresh(analysis)
    
    # Start background processing
    background_tasks.add_task(process_analysis, analysis.id, file_path, MediaType.IMAGE, db)
    
    return DetectionResponse(
        analysis_id=analysis.id,
        status="processing",
        message="Image analysis started"
    )

@router.post("/video", response_model=DetectionResponse)
async def detect_video(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Detect AI-generated content in videos."""
    
    # Validate file size
    if file.size > settings.MAX_FILE_SIZE:
        raise FileProcessingError("File size exceeds maximum limit")
    
    # Read file content
    content = await file.read()
    file_hash = get_file_hash(content)
    
    # Check for duplicate analysis
    existing_analysis = db.query(MediaAnalysis).filter(
        MediaAnalysis.file_hash == file_hash,
        MediaAnalysis.user_id == current_user.id
    ).first()
    
    if existing_analysis and existing_analysis.is_completed:
        return DetectionResponse(
            analysis_id=existing_analysis.id,
            status="completed",
            message="Analysis already exists for this file"
        )
    
    # Reset file pointer
    await file.seek(0)
    
    # Save file
    file_path = await save_uploaded_file(file, file_hash)
    
    # Create analysis record
    analysis = MediaAnalysis(
        user_id=current_user.id,
        file_path=file_path,
        original_filename=file.filename,
        file_hash=file_hash,
        file_size=file.size,
        media_type=MediaType.VIDEO,
        is_processing=True
    )
    
    db.add(analysis)
    db.commit()
    db.refresh(analysis)
    
    # Start background processing
    background_tasks.add_task(process_analysis, analysis.id, file_path, MediaType.VIDEO, db)
    
    return DetectionResponse(
        analysis_id=analysis.id,
        status="processing",
        message="Video analysis started"
    )

@router.post("/audio", response_model=DetectionResponse)
async def detect_audio(
    background_tasks: BackgroundTasks,
    file: UploadFile = File(...),
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Detect AI-generated content in audio."""
    
    # Validate file size
    if file.size > settings.MAX_FILE_SIZE:
        raise FileProcessingError("File size exceeds maximum limit")
    
    # Read file content
    content = await file.read()
    file_hash = get_file_hash(content)
    
    # Check for duplicate analysis
    existing_analysis = db.query(MediaAnalysis).filter(
        MediaAnalysis.file_hash == file_hash,
        MediaAnalysis.user_id == current_user.id
    ).first()
    
    if existing_analysis and existing_analysis.is_completed:
        return DetectionResponse(
            analysis_id=existing_analysis.id,
            status="completed",
            message="Analysis already exists for this file"
        )
    
    # Reset file pointer
    await file.seek(0)
    
    # Save file
    file_path = await save_uploaded_file(file, file_hash)
    
    # Create analysis record
    analysis = MediaAnalysis(
        user_id=current_user.id,
        file_path=file_path,
        original_filename=file.filename,
        file_hash=file_hash,
        file_size=file.size,
        media_type=MediaType.AUDIO,
        is_processing=True
    )
    
    db.add(analysis)
    db.commit()
    db.refresh(analysis)
    
    # Start background processing
    background_tasks.add_task(process_analysis, analysis.id, file_path, MediaType.AUDIO, db)
    
    return DetectionResponse(
        analysis_id=analysis.id,
        status="processing",
        message="Audio analysis started"
    )

@router.get("/status/{analysis_id}", response_model=AnalysisStatus)
async def get_analysis_status(
    analysis_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get the status of an analysis."""
    
    analysis = db.query(MediaAnalysis).filter(
        MediaAnalysis.id == analysis_id,
        MediaAnalysis.user_id == current_user.id
    ).first()
    
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")
    
    return AnalysisStatus(
        analysis_id=analysis.id,
        is_processing=analysis.is_processing,
        is_completed=analysis.is_completed,
        confidence_score=analysis.confidence_score,
        verdict=analysis.verdict,
        error_message=analysis.error_message
    )

@router.get("/result/{analysis_id}", response_model=DetectionResult)
async def get_analysis_result(
    analysis_id: int,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get the detailed result of an analysis."""
    
    analysis = db.query(MediaAnalysis).filter(
        MediaAnalysis.id == analysis_id,
        MediaAnalysis.user_id == current_user.id
    ).first()
    
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")
    
    if not analysis.is_completed:
        raise HTTPException(status_code=400, detail="Analysis not completed yet")
    
    return DetectionResult(
        analysis_id=analysis.id,
        confidence_score=analysis.confidence_score or 0.0,
        verdict=analysis.verdict or Verdict.POSSIBLY_AI,
        result_details=analysis.result_json or {},
        metadata=analysis.metadata_json or {},
        processing_time=analysis.processing_time or 0.0
    )

@router.get("/history")
async def get_analysis_history(
    skip: int = 0,
    limit: int = 20,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Get user's analysis history."""
    
    analyses = db.query(MediaAnalysis).filter(
        MediaAnalysis.user_id == current_user.id
    ).order_by(MediaAnalysis.created_at.desc()).offset(skip).limit(limit).all()
    
    return [
        {
            "id": analysis.id,
            "original_filename": analysis.original_filename,
            "media_type": analysis.media_type,
            "confidence_score": analysis.confidence_score,
            "verdict": analysis.verdict,
            "is_processing": analysis.is_processing,
            "is_completed": analysis.is_completed,
            "created_at": analysis.created_at
        }
        for analysis in analyses
    ]
