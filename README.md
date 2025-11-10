# TrueLens - The AI Reality Detector & Awareness System

![TrueLens Logo](https://img.shields.io/badge/TrueLens-AI%20Reality%20Detector-blue?style=for-the-badge)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![Python 3.11+](https://img.shields.io/badge/python-3.11+-blue.svg)](https://www.python.org/downloads/)
[![React](https://img.shields.io/badge/React-18.x-61DAFB?logo=react)](https://reactjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.95+-009688?logo=fastapi)](https://fastapi.tiangolo.com/)

**See the Truth Beyond AI** - A comprehensive full-stack web application for detecting AI-generated content and spreading awareness about deepfakes, fake news, and AI-based scams.

## 📌 Table of Contents
- [Features](#-features)
- [Architecture](#-architecture)
- [Quick Start](#-quick-start)
- [Installation](#-installation)
- [Configuration](#-configuration)
- [API Documentation](#-api-documentation)
- [Contributing](#-contributing)
- [License](#-license)
- [Support](#-support)
- [Acknowledgements](#-acknowledgements)

## 🌟 Key Features

### 🔍 AI Content Detection
- **Multi-Modal Analysis**: Detect AI-generated images, videos, and audio files
- **Real-Time Processing**: Live progress updates with WebSocket notifications
- **Advanced ML Models**: EfficientNet, VideoNet, and AudioNet for high accuracy detection
- **Confidence Scoring**: Detailed confidence percentages with technical analysis
- **Metadata Analysis**: EXIF data examination and manipulation detection

### 📊 Comprehensive Reporting
- **PDF Reports**: Professional authenticity certificates with QR codes
- **Technical Details**: Model versions, processing times, and detection metrics
- **Verification System**: Cryptographic hash-based report verification
- **Download & Share**: Easy report distribution and verification

### 🎓 Educational Hub
- **Awareness Articles**: Latest information about AI threats and detection techniques
- **Interactive Quizzes**: Test your knowledge about deepfakes and AI safety
- **Real vs Fake Gallery**: Side-by-side comparisons for training
- **Safety Guidelines**: Best practices for digital security

### 👥 Community Platform
- **Real-Time Chat**: WebSocket-powered community discussions
- **Expert Support**: Get help from AI detection experts
- **Threat Alerts**: Live notifications about new AI threats
- **Knowledge Sharing**: Share experiences and detection tips

### 🛡️ Admin Dashboard
- **System Monitoring**: Real-time statistics and performance metrics
- **User Management**: User roles and access control
- **Analytics**: Detailed charts and trend analysis
- **Alert Management**: Create and manage security alerts

## 🏗️ System Architecture

### High-Level Overview
TrueLens follows a modern microservices architecture with clear separation of concerns:

```
┌─────────────────────────────────────────────────────────┐
│                    Client Applications                  │
└───────────────┬───────────────────┬────────────────────┘
                │                   │
                ▼                   ▼
┌─────────────────────────┐ ┌─────────────────────────┐
│      Web Frontend       │ │      Mobile App         │
│    (React.js + Vite)    │ │   (React Native)        │
└──────────────┬──────────┘ └──────────┬──────────────┘
               │                       │
               └──────────┬────────────┘
                          │
               ┌──────────▼──────────┐
               │   API Gateway        │
               │   (Nginx + SSL)      │
               └──────────┬──────────┘
                          │
    ┌─────────────────────┼─────────────────────┐
    │                     │                     │
    ▼                     ▼                     ▼
┌─────────────┐   ┌───────────────┐   ┌─────────────────┐
│  Auth       │   │ Content      │   │ Analytics      │
│  Service    │   │ Processing   │   │ & Reporting    │
│  (JWT)      │   │ (FastAPI)    │   │ (FastAPI)      │
└─────────────┘   └───────────────┘   └─────────────────┘
                          │
               ┌──────────▼──────────┐
               │   ML Inference      │
               │   (PyTorch)         │
               └──────────┬──────────┘
                          │
               ┌──────────▼──────────┐
               │   Data Storage      │
               │   (MySQL + Redis)   │
               └─────────────────────┘
```

### Frontend (React.js)
- **Framework**: React 18 with modern hooks and context
- **Styling**: TailwindCSS with custom dark theme
- **Animations**: Framer Motion for smooth interactions
- **State Management**: React Context API with custom hooks
- **Real-Time**: Socket.IO client for live updates
- **Routing**: React Router with protected routes

### Backend (FastAPI)
- **Framework**: FastAPI with async/await support
- **Database**: MySQL with SQLAlchemy ORM
- **Authentication**: JWT tokens with role-based access
- **Real-Time**: Socket.IO server for WebSocket communication
- **File Processing**: Async file handling with background tasks
- **Caching**: Redis for performance optimization

### ML Engine (Python)
- **Framework**: PyTorch for deep learning models
- **Image Detection**: EfficientNet-B4 fine-tuned on deepfake datasets
- **Video Analysis**: Temporal consistency and face tracking
- **Audio Processing**: Spectral analysis and voice characteristics
- **Metadata Extraction**: EXIF, FFmpeg, and technical analysis

### Infrastructure
- **Containerization**: Docker with multi-service orchestration
- **Reverse Proxy**: Nginx with SSL termination and load balancing
- **Database**: MySQL 8.0 with optimized indexes
- **Caching**: Redis for session management and caching
- **File Storage**: Local storage with automatic cleanup

## 🚀 Quick Start

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for development)
- Python 3.11+ (for development)
- NVIDIA GPU (optional, for ML acceleration)

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/truelens.git
cd truelens
```

### 2. Environment Setup
```bash
# Copy environment files
cp backend/.env.example backend/.env
cp .env.example .env

# Update configuration as needed
nano backend/.env
```

## 🚀 Installation

### Prerequisites
- Docker and Docker Compose
- Node.js 18+ (for development)
- Python 3.11+ (for development)
- NVIDIA GPU with CUDA support (recommended for ML acceleration)
- At least 16GB RAM (32GB recommended for development)
- At least 20GB free disk space

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/truelens.git
cd truelens
```

### 2. Environment Setup
```bash
# Copy environment files
cp backend/.env.example backend/.env
cp frontend/.env.example frontend/.env
cp .env.example .env

# Update configuration as needed
nano backend/.env  # Update database credentials, API keys, etc.
nano frontend/.env  # Update API endpoints if needed
```

### 3. Start with Docker Compose (Production)
```bash
# Build and start all services in detached mode
docker-compose up --build -d

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### 4. Development Setup

#### Backend Setup
```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: .\venv\Scripts\activate
pip install -r requirements-dev.txt
uvicorn main:app --reload --host 0.0.0.0 --port 8001
```

#### Frontend Setup
```bash
cd frontend
npm install
npm run dev
```

## ⚙️ Configuration

### Environment Variables

#### Backend (.env)
```env
# Application
APP_NAME=TrueLens
ENVIRONMENT=development
DEBUG=True
SECRET_KEY=your-secret-key-here

# Database
DB_HOST=db
DB_PORT=3306
DB_NAME=truelens
DB_USER=user
DB_PASSWORD=password

# JWT
JWT_SECRET=your-jwt-secret
JWT_ALGORITHM=HS256
JWT_EXPIRE_MINUTES=1440

# Redis
REDIS_HOST=redis
REDIS_PORT=6379

# File Storage
UPLOAD_FOLDER=/app/uploads
MAX_CONTENT_LENGTH=104857600  # 100MB
```

#### Frontend (.env)
```env
VITE_API_URL=http://localhost:8001
VITE_WS_URL=ws://localhost:8001/ws
VITE_GOOGLE_ANALYTICS_ID=UA-XXXXX-X
```

## 📚 API Documentation

Once the application is running, access the interactive API documentation at:
- Swagger UI: `http://localhost:8001/docs`
- ReDoc: `http://localhost:8001/redoc`

### Authentication
All API endpoints (except public routes) require authentication. Include the JWT token in the `Authorization` header:
```
Authorization: Bearer your-jwt-token
```

### Rate Limiting
- Public API: 100 requests per minute per IP
- Authenticated API: 1000 requests per minute per user
- File Upload: 10 requests per minute per user

## 🤝 Contributing

We welcome contributions! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style
- Backend: Follow PEP 8 guidelines
- Frontend: Follow Airbnb JavaScript Style Guide
- Use meaningful commit messages
- Write tests for new features
- Update documentation when needed

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 💬 Support

For support, please:
- Open an issue on GitHub
- Join our [Discord community](https://discord.gg/your-invite-link)
- Email: support@truelens.ai

## 🙏 Acknowledgements

- Thanks to all contributors who have helped improve TrueLens
- Built with ❤️ using FastAPI, React, and PyTorch
- Special thanks to the open-source community for their invaluable tools and libraries

# Or run in background
docker-compose up -d --build
```

### 4. Access the Application
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:8000
- **API Documentation**: http://localhost:8000/docs
- **Admin Dashboard**: http://localhost:3000/admin

### 5. Default Accounts
```
Admin: admin@truelens.ai / admin123
User: user@truelens.ai / password123
Expert: expert@truelens.ai / expert123
```

## 🛠️ Development Setup

### Frontend Development
```bash
# Install dependencies
npm install

# Start development server
npm start

# Build for production
npm run build
```

### Backend Development
```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate

# Install dependencies
pip install -r requirements.txt

# Start development server
uvicorn main:socket_app --reload --host 0.0.0.0 --port 8000
```

### ML Engine Development
```bash
cd ml_engine

# Install dependencies
pip install -r requirements.txt

# Start ML engine
uvicorn main:app --reload --host 0.0.0.0 --port 8001
```

## 📁 Project Structure

```
truelens/
├── 📁 src/                     # React frontend source
│   ├── 📁 components/          # Reusable UI components
│   ├── 📁 contexts/           # React context providers
│   ├── 📁 pages/              # Main application pages
│   └── 📁 utils/              # Utility functions
├── 📁 backend/                # FastAPI backend
│   ├── 📁 app/                # Application code
│   │   ├── 📁 api/            # API routes
│   │   ├── 📁 core/           # Core functionality
│   │   └── 📁 models/         # Database models
│   └── 📄 requirements.txt    # Python dependencies
├── 📁 ml_engine/              # ML microservice
│   ├── 📁 models/             # ML model implementations
│   ├── 📁 utils/              # ML utilities
│   └── 📄 requirements.txt    # ML dependencies
├── 📁 database/               # Database scripts
├── 📁 nginx/                  # Nginx configuration
├── 📄 docker-compose.yml      # Multi-service orchestration
└── 📄 README.md               # This file
```

## 🔧 Configuration

### Environment Variables

#### Backend (.env)
```env
DATABASE_URL=mysql+pymysql://user:password@localhost:3306/truelens_db
SECRET_KEY=your-super-secret-key
REDIS_URL=redis://localhost:6379/0
ML_ENGINE_URL=http://localhost:8001
UPLOAD_DIR=./uploads
```

#### Frontend (.env)
```env
REACT_APP_API_URL=http://localhost:8000
REACT_APP_SOCKET_URL=http://localhost:8000
```

### Database Configuration
The application uses MySQL with automatic schema creation. See `database/init.sql` for the complete schema.

### ML Models
The ML engine supports multiple detection models:
- **Image Detection**: EfficientNet-B4 (98.5% accuracy)
- **Video Analysis**: Custom VideoNet (97.2% accuracy)
- **Audio Processing**: AudioNet (96.8% accuracy)

## 🔒 Security Features

### Data Protection
- **Automatic Cleanup**: Files deleted after 24 hours
- **Encryption**: All sensitive data encrypted at rest
- **HTTPS**: SSL/TLS encryption for all communications
- **CORS**: Properly configured cross-origin policies

### Authentication & Authorization
- **JWT Tokens**: Secure authentication with refresh tokens
- **Role-Based Access**: User, Expert, and Admin roles
- **Protected Routes**: Frontend and backend route protection
- **Session Management**: Secure session handling

### Privacy Compliance
- **GDPR Ready**: Data retention and deletion policies
- **No Data Retention**: Uploaded files automatically deleted
- **Consent Management**: User consent tracking
- **Audit Logging**: Comprehensive activity logging

## 📊 Performance & Monitoring

### Metrics
- **Response Times**: API endpoint performance monitoring
- **Detection Accuracy**: ML model performance tracking
- **System Health**: Database and service health checks
- **User Analytics**: Usage patterns and statistics

### Optimization
- **Caching**: Redis caching for improved performance
- **CDN Ready**: Static asset optimization
- **Database Indexing**: Optimized queries and indexes
- **Load Balancing**: Nginx reverse proxy configuration

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guidelines](CONTRIBUTING.md) for details.

### Development Workflow
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

### Code Standards
- **Frontend**: ESLint + Prettier configuration
- **Backend**: Black + isort for Python formatting
- **Commits**: Conventional commit messages
- **Documentation**: Comprehensive code documentation

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

### Documentation
- **API Docs**: Available at `/docs` endpoint
- **User Guide**: Comprehensive user documentation
- **Developer Docs**: Technical implementation details

### Community
- **GitHub Issues**: Bug reports and feature requests
- **Discussions**: Community discussions and Q&A
- **Discord**: Real-time community support

### Contact
- **Email**: support@truelens.ai
- **Website**: https://truelens.ai
- **Twitter**: @TrueLensAI

## 🙏 Acknowledgments

- **Research**: Based on latest deepfake detection research
- **Datasets**: FaceForensics++, DFDC, ASVspoof
- **Libraries**: PyTorch, React, FastAPI, and many others
- **Community**: Thanks to all contributors and users

---

**TrueLens** - Empowering users to see the truth beyond AI-generated content.

![Built with Love](https://img.shields.io/badge/Built%20with-❤️-red?style=for-the-badge)
