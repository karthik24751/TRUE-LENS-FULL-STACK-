from fastapi import HTTPException, status

class TrueLensException(HTTPException):
    """Base exception for TrueLens application."""
    def __init__(self, status_code: int, detail: str):
        self.status_code = status_code
        self.detail = detail
        super().__init__(status_code=status_code, detail=detail)

class AuthenticationError(TrueLensException):
    """Authentication related errors."""
    def __init__(self, detail: str = "Authentication failed"):
        super().__init__(status_code=status.HTTP_401_UNAUTHORIZED, detail=detail)

class AuthorizationError(TrueLensException):
    """Authorization related errors."""
    def __init__(self, detail: str = "Not enough permissions"):
        super().__init__(status_code=status.HTTP_403_FORBIDDEN, detail=detail)

class ValidationError(TrueLensException):
    """Validation related errors."""
    def __init__(self, detail: str = "Validation failed"):
        super().__init__(status_code=status.HTTP_422_UNPROCESSABLE_ENTITY, detail=detail)

class NotFoundError(TrueLensException):
    """Resource not found errors."""
    def __init__(self, detail: str = "Resource not found"):
        super().__init__(status_code=status.HTTP_404_NOT_FOUND, detail=detail)

class FileProcessingError(TrueLensException):
    """File processing related errors."""
    def __init__(self, detail: str = "File processing failed"):
        super().__init__(status_code=status.HTTP_400_BAD_REQUEST, detail=detail)

class MLEngineError(TrueLensException):
    """ML engine related errors."""
    def __init__(self, detail: str = "ML engine error"):
        super().__init__(status_code=status.HTTP_503_SERVICE_UNAVAILABLE, detail=detail)
