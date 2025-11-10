import os
import json
from typing import Dict, Any, Optional
from PIL import Image
from PIL.ExifTags import TAGS
import cv2
import librosa
import exifread
import logging

logger = logging.getLogger(__name__)

class MetadataAnalyzer:
    """Analyze metadata from media files to detect manipulation signs."""
    
    def __init__(self):
        self.supported_image_formats = ['.jpg', '.jpeg', '.png', '.tiff', '.tif']
        self.supported_video_formats = ['.mp4', '.avi', '.mov', '.wmv', '.flv', '.webm', '.mkv']
        self.supported_audio_formats = ['.mp3', '.wav', '.flac', '.aac', '.ogg', '.m4a']
    
    def extract_metadata(self, file_path: str, media_type: str) -> Dict[str, Any]:
        """
        Extract metadata from media file.
        
        Args:
            file_path: Path to the media file
            media_type: Type of media ('image', 'video', 'audio')
            
        Returns:
            Dictionary containing extracted metadata
        """
        try:
            if media_type == "image":
                return self._extract_image_metadata(file_path)
            elif media_type == "video":
                return self._extract_video_metadata(file_path)
            elif media_type == "audio":
                return self._extract_audio_metadata(file_path)
            else:
                return {"error": f"Unsupported media type: {media_type}"}
                
        except Exception as e:
            logger.error(f"Metadata extraction failed: {e}")
            return {"error": str(e)}
    
    def _extract_image_metadata(self, file_path: str) -> Dict[str, Any]:
        """Extract metadata from image files."""
        metadata = {
            "file_info": self._get_file_info(file_path),
            "exif_data": {},
            "manipulation_indicators": [],
            "technical_analysis": {}
        }
        
        try:
            # Extract EXIF data using PIL
            with Image.open(file_path) as img:
                metadata["image_info"] = {
                    "format": img.format,
                    "mode": img.mode,
                    "size": img.size,
                    "has_transparency": img.mode in ('RGBA', 'LA') or 'transparency' in img.info
                }
                
                # Get EXIF data
                exif_data = img.getexif()
                if exif_data:
                    for tag_id, value in exif_data.items():
                        tag = TAGS.get(tag_id, tag_id)
                        metadata["exif_data"][tag] = str(value)
            
            # Extract detailed EXIF using exifread
            with open(file_path, 'rb') as f:
                exif_tags = exifread.process_file(f)
                for tag, value in exif_tags.items():
                    if tag not in ['JPEGThumbnail', 'TIFFThumbnail']:
                        metadata["exif_data"][tag] = str(value)
            
            # Analyze for manipulation indicators
            metadata["manipulation_indicators"] = self._analyze_image_manipulation_indicators(metadata)
            
            # Technical analysis
            metadata["technical_analysis"] = self._analyze_image_technical_properties(file_path)
            
        except Exception as e:
            logger.warning(f"Image metadata extraction failed: {e}")
            metadata["error"] = str(e)
        
        return metadata
    
    def _extract_video_metadata(self, file_path: str) -> Dict[str, Any]:
        """Extract metadata from video files."""
        metadata = {
            "file_info": self._get_file_info(file_path),
            "video_properties": {},
            "codec_info": {},
            "manipulation_indicators": [],
            "technical_analysis": {}
        }
        
        try:
            # Use OpenCV to extract video properties
            cap = cv2.VideoCapture(file_path)
            
            if cap.isOpened():
                metadata["video_properties"] = {
                    "frame_count": int(cap.get(cv2.CAP_PROP_FRAME_COUNT)),
                    "fps": cap.get(cv2.CAP_PROP_FPS),
                    "width": int(cap.get(cv2.CAP_PROP_FRAME_WIDTH)),
                    "height": int(cap.get(cv2.CAP_PROP_FRAME_HEIGHT)),
                    "fourcc": int(cap.get(cv2.CAP_PROP_FOURCC)),
                    "duration_seconds": cap.get(cv2.CAP_PROP_FRAME_COUNT) / cap.get(cv2.CAP_PROP_FPS) if cap.get(cv2.CAP_PROP_FPS) > 0 else 0
                }
                
                # Convert fourcc to readable format
                fourcc = int(cap.get(cv2.CAP_PROP_FOURCC))
                fourcc_str = "".join([chr((fourcc >> 8 * i) & 0xFF) for i in range(4)])
                metadata["codec_info"]["video_codec"] = fourcc_str
            
            cap.release()
            
            # Analyze for manipulation indicators
            metadata["manipulation_indicators"] = self._analyze_video_manipulation_indicators(metadata)
            
            # Technical analysis
            metadata["technical_analysis"] = self._analyze_video_technical_properties(file_path)
            
        except Exception as e:
            logger.warning(f"Video metadata extraction failed: {e}")
            metadata["error"] = str(e)
        
        return metadata
    
    def _extract_audio_metadata(self, file_path: str) -> Dict[str, Any]:
        """Extract metadata from audio files."""
        metadata = {
            "file_info": self._get_file_info(file_path),
            "audio_properties": {},
            "manipulation_indicators": [],
            "technical_analysis": {}
        }
        
        try:
            # Use librosa to extract audio properties
            y, sr = librosa.load(file_path, sr=None)
            
            metadata["audio_properties"] = {
                "sample_rate": sr,
                "duration_seconds": len(y) / sr,
                "channels": 1 if len(y.shape) == 1 else y.shape[0],
                "total_samples": len(y),
                "bit_depth": "unknown",  # librosa doesn't provide this directly
                "format": os.path.splitext(file_path)[1].lower()
            }
            
            # Additional audio analysis
            metadata["technical_analysis"] = self._analyze_audio_technical_properties(y, sr)
            
            # Analyze for manipulation indicators
            metadata["manipulation_indicators"] = self._analyze_audio_manipulation_indicators(metadata)
            
        except Exception as e:
            logger.warning(f"Audio metadata extraction failed: {e}")
            metadata["error"] = str(e)
        
        return metadata
    
    def _get_file_info(self, file_path: str) -> Dict[str, Any]:
        """Get basic file information."""
        try:
            stat = os.stat(file_path)
            return {
                "filename": os.path.basename(file_path),
                "file_size": stat.st_size,
                "creation_time": stat.st_ctime,
                "modification_time": stat.st_mtime,
                "extension": os.path.splitext(file_path)[1].lower()
            }
        except Exception as e:
            logger.warning(f"File info extraction failed: {e}")
            return {"error": str(e)}
    
    def _analyze_image_manipulation_indicators(self, metadata: Dict[str, Any]) -> list:
        """Analyze image metadata for manipulation indicators."""
        indicators = []
        
        exif_data = metadata.get("exif_data", {})
        
        # Check for missing EXIF data (suspicious for modern cameras)
        if not exif_data or len(exif_data) < 5:
            indicators.append({
                "type": "missing_exif",
                "severity": "medium",
                "description": "Limited or missing EXIF data, which is unusual for photos from modern cameras"
            })
        
        # Check for software manipulation indicators
        software_tags = ["Software", "ProcessingSoftware", "CreatorTool"]
        for tag in software_tags:
            if tag in exif_data:
                software = exif_data[tag].lower()
                if any(editor in software for editor in ["photoshop", "gimp", "paint", "editor"]):
                    indicators.append({
                        "type": "editing_software",
                        "severity": "high",
                        "description": f"Image processed with editing software: {exif_data[tag]}"
                    })
        
        # Check for inconsistent timestamps
        timestamp_tags = ["DateTime", "DateTimeOriginal", "DateTimeDigitized"]
        timestamps = [exif_data.get(tag) for tag in timestamp_tags if tag in exif_data]
        if len(set(timestamps)) > 1:
            indicators.append({
                "type": "timestamp_inconsistency",
                "severity": "medium",
                "description": "Inconsistent timestamps in EXIF data"
            })
        
        # Check for unusual camera settings
        if "FNumber" in exif_data and "ExposureTime" in exif_data:
            try:
                f_number = float(exif_data["FNumber"])
                exposure_time = float(exif_data["ExposureTime"])
                
                # Check for unusual combinations
                if f_number < 1.0 or f_number > 32.0:
                    indicators.append({
                        "type": "unusual_camera_settings",
                        "severity": "low",
                        "description": f"Unusual f-number: {f_number}"
                    })
            except ValueError:
                pass
        
        # Check for GPS data inconsistencies
        gps_tags = [tag for tag in exif_data.keys() if "GPS" in tag]
        if gps_tags and len(gps_tags) < 4:
            indicators.append({
                "type": "incomplete_gps",
                "severity": "low",
                "description": "Incomplete GPS data in EXIF"
            })
        
        return indicators
    
    def _analyze_video_manipulation_indicators(self, metadata: Dict[str, Any]) -> list:
        """Analyze video metadata for manipulation indicators."""
        indicators = []
        
        video_props = metadata.get("video_properties", {})
        
        # Check for unusual frame rates
        fps = video_props.get("fps", 0)
        if fps > 0:
            if fps < 15 or fps > 120:
                indicators.append({
                    "type": "unusual_framerate",
                    "severity": "medium",
                    "description": f"Unusual frame rate: {fps} fps"
                })
            
            # Check if fps is not a common value
            common_fps = [23.976, 24, 25, 29.97, 30, 50, 59.94, 60]
            if not any(abs(fps - common) < 0.1 for common in common_fps):
                indicators.append({
                    "type": "non_standard_framerate",
                    "severity": "low",
                    "description": f"Non-standard frame rate: {fps} fps"
                })
        
        # Check for unusual resolutions
        width = video_props.get("width", 0)
        height = video_props.get("height", 0)
        if width > 0 and height > 0:
            aspect_ratio = width / height
            
            # Check for unusual aspect ratios
            common_ratios = [16/9, 4/3, 21/9, 1/1]
            if not any(abs(aspect_ratio - ratio) < 0.1 for ratio in common_ratios):
                indicators.append({
                    "type": "unusual_aspect_ratio",
                    "severity": "low",
                    "description": f"Unusual aspect ratio: {aspect_ratio:.2f}"
                })
        
        # Check for very short or very long duration
        duration = video_props.get("duration_seconds", 0)
        if duration > 0:
            if duration < 1:
                indicators.append({
                    "type": "very_short_duration",
                    "severity": "medium",
                    "description": f"Very short video duration: {duration:.2f} seconds"
                })
            elif duration > 3600:  # 1 hour
                indicators.append({
                    "type": "very_long_duration",
                    "severity": "low",
                    "description": f"Very long video duration: {duration:.2f} seconds"
                })
        
        return indicators
    
    def _analyze_audio_manipulation_indicators(self, metadata: Dict[str, Any]) -> list:
        """Analyze audio metadata for manipulation indicators."""
        indicators = []
        
        audio_props = metadata.get("audio_properties", {})
        
        # Check for unusual sample rates
        sample_rate = audio_props.get("sample_rate", 0)
        if sample_rate > 0:
            common_rates = [8000, 16000, 22050, 44100, 48000, 96000, 192000]
            if sample_rate not in common_rates:
                indicators.append({
                    "type": "unusual_sample_rate",
                    "severity": "medium",
                    "description": f"Unusual sample rate: {sample_rate} Hz"
                })
        
        # Check for very short or very long duration
        duration = audio_props.get("duration_seconds", 0)
        if duration > 0:
            if duration < 0.5:
                indicators.append({
                    "type": "very_short_duration",
                    "severity": "medium",
                    "description": f"Very short audio duration: {duration:.2f} seconds"
                })
            elif duration > 7200:  # 2 hours
                indicators.append({
                    "type": "very_long_duration",
                    "severity": "low",
                    "description": f"Very long audio duration: {duration:.2f} seconds"
                })
        
        return indicators
    
    def _analyze_image_technical_properties(self, file_path: str) -> Dict[str, Any]:
        """Analyze technical properties of image."""
        try:
            with Image.open(file_path) as img:
                # Calculate compression ratio estimate
                file_size = os.path.getsize(file_path)
                uncompressed_size = img.width * img.height * len(img.getbands())
                compression_ratio = file_size / uncompressed_size if uncompressed_size > 0 else 0
                
                return {
                    "compression_ratio": compression_ratio,
                    "color_space": img.mode,
                    "has_alpha": img.mode in ('RGBA', 'LA'),
                    "estimated_quality": self._estimate_jpeg_quality(file_path) if img.format == 'JPEG' else None
                }
        except Exception as e:
            logger.warning(f"Image technical analysis failed: {e}")
            return {}
    
    def _analyze_video_technical_properties(self, file_path: str) -> Dict[str, Any]:
        """Analyze technical properties of video."""
        try:
            file_size = os.path.getsize(file_path)
            
            # Estimate bitrate
            cap = cv2.VideoCapture(file_path)
            if cap.isOpened():
                fps = cap.get(cv2.CAP_PROP_FPS)
                frame_count = cap.get(cv2.CAP_PROP_FRAME_COUNT)
                duration = frame_count / fps if fps > 0 else 0
                
                bitrate = (file_size * 8) / duration if duration > 0 else 0  # bits per second
                
                cap.release()
                
                return {
                    "estimated_bitrate": bitrate,
                    "file_size_mb": file_size / (1024 * 1024),
                    "compression_efficiency": self._calculate_video_compression_efficiency(file_size, frame_count, fps)
                }
            
        except Exception as e:
            logger.warning(f"Video technical analysis failed: {e}")
        
        return {}
    
    def _analyze_audio_technical_properties(self, audio: any, sample_rate: int) -> Dict[str, Any]:
        """Analyze technical properties of audio."""
        try:
            import numpy as np
            
            # Calculate dynamic range
            dynamic_range = np.max(audio) - np.min(audio)
            
            # Calculate RMS level
            rms_level = np.sqrt(np.mean(audio**2))
            
            # Calculate peak level
            peak_level = np.max(np.abs(audio))
            
            # Calculate crest factor
            crest_factor = peak_level / rms_level if rms_level > 0 else 0
            
            return {
                "dynamic_range": float(dynamic_range),
                "rms_level": float(rms_level),
                "peak_level": float(peak_level),
                "crest_factor": float(crest_factor),
                "clipping_detected": peak_level >= 0.99
            }
            
        except Exception as e:
            logger.warning(f"Audio technical analysis failed: {e}")
            return {}
    
    def _estimate_jpeg_quality(self, file_path: str) -> Optional[int]:
        """Estimate JPEG quality factor."""
        try:
            # This is a simplified estimation
            # In practice, you'd use more sophisticated methods
            file_size = os.path.getsize(file_path)
            
            with Image.open(file_path) as img:
                pixel_count = img.width * img.height
                bytes_per_pixel = file_size / pixel_count
                
                # Rough quality estimation based on compression ratio
                if bytes_per_pixel > 3:
                    return 95
                elif bytes_per_pixel > 2:
                    return 85
                elif bytes_per_pixel > 1:
                    return 75
                elif bytes_per_pixel > 0.5:
                    return 60
                else:
                    return 40
                    
        except Exception as e:
            logger.warning(f"JPEG quality estimation failed: {e}")
            return None
    
    def _calculate_video_compression_efficiency(self, file_size: int, frame_count: float, fps: float) -> float:
        """Calculate video compression efficiency metric."""
        try:
            # Estimate uncompressed size (rough calculation)
            # Assuming 24-bit color depth and standard resolution
            estimated_uncompressed = frame_count * 1920 * 1080 * 3  # Rough estimate
            
            compression_ratio = file_size / estimated_uncompressed if estimated_uncompressed > 0 else 0
            
            return compression_ratio
            
        except Exception as e:
            logger.warning(f"Compression efficiency calculation failed: {e}")
            return 0.0
