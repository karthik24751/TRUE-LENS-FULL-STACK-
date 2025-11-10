from fastapi import FastAPI, HTTPException, Depends, status
from fastapi.middleware.cors import CORSMiddleware
from fastapi.staticfiles import StaticFiles
from fastapi.responses import JSONResponse
import socketio
import uvicorn
import os
from contextlib import asynccontextmanager

from app.core.config import settings
from app.core.database import engine, get_db
from app.models import models
from app.api.v1 import auth, detection, reports, awareness, admin, websocket
from app.core.security import get_current_user
from app.core.exceptions import TrueLensException

# Create database tables
models.Base.metadata.create_all(bind=engine)

# Socket.IO server
sio = socketio.AsyncServer(
    async_mode='asgi',
    cors_allowed_origins="*",
    logger=True,
    engineio_logger=True
)

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Startup
    print("🚀 TrueLens API Server Starting...")
    
    # Create upload directory
    os.makedirs(settings.UPLOAD_DIR, exist_ok=True)
    
    yield
    
    # Shutdown
    print("🛑 TrueLens API Server Shutting Down...")

# FastAPI app
app = FastAPI(
    title="TrueLens API",
    description="The AI Reality Detector & Awareness System API",
    version="1.0.0",
    lifespan=lifespan
)

# CORS middleware
app.add_middleware(
    CORSMiddleware,
    allow_origins=["http://localhost:3000", "http://127.0.0.1:3000"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Mount Socket.IO
socket_app = socketio.ASGIApp(sio, app)

# Static files
app.mount("/uploads", StaticFiles(directory=settings.UPLOAD_DIR), name="uploads")

# Exception handlers
@app.exception_handler(TrueLensException)
async def truelens_exception_handler(request, exc: TrueLensException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )

@app.exception_handler(HTTPException)
async def http_exception_handler(request, exc: HTTPException):
    return JSONResponse(
        status_code=exc.status_code,
        content={"detail": exc.detail}
    )

# Health check
@app.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "TrueLens API",
        "version": "1.0.0"
    }

# API routes
app.include_router(auth.router, prefix="/auth", tags=["Authentication"])
app.include_router(detection.router, prefix="/detect", tags=["AI Detection"])
app.include_router(reports.router, prefix="/reports", tags=["Reports"])
app.include_router(awareness.router, prefix="/awareness", tags=["Awareness"])
app.include_router(admin.router, prefix="/admin", tags=["Admin"])

# WebSocket events
@sio.event
async def connect(sid, environ, auth):
    print(f"Client {sid} connected")
    await sio.emit('connected', {'message': 'Connected to TrueLens'}, room=sid)

@sio.event
async def disconnect(sid):
    print(f"Client {sid} disconnected")

@sio.event
async def join_room(sid, data):
    room = data.get('room', 'general')
    await sio.enter_room(sid, room)
    await sio.emit('joined_room', {'room': room}, room=sid)

@sio.event
async def leave_room(sid, data):
    room = data.get('room', 'general')
    await sio.leave_room(sid, room)
    await sio.emit('left_room', {'room': room}, room=sid)

@sio.event
async def community_message(sid, data):
    room = data.get('room', 'general')
    message = data.get('message')
    timestamp = data.get('timestamp')
    
    # Broadcast to all users in the room
    await sio.emit('community_message', {
        'message': message,
        'timestamp': timestamp,
        'room': room
    }, room=room)

# Root endpoint
@app.get("/")
async def root():
    return {
        "message": "Welcome to TrueLens API",
        "description": "The AI Reality Detector & Awareness System",
        "version": "1.0.0",
        "docs": "/docs"
    }

if __name__ == "__main__":
    uvicorn.run(
        "main:socket_app",
        host="0.0.0.0",
        port=8000,
        reload=True,
        log_level="info"
    )
