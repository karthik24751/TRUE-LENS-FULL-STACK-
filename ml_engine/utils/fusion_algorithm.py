import numpy as np
from typing import Dict, Any, List, Optional
import logging

logger = logging.getLogger(__name__)

class FusionAlgorithm:
    """Fusion algorithm to combine multiple detection results into a final verdict."""
    
    def __init__(self):
        # Default weights for different detection methods
        self.default_weights = {
            "neural_network": 0.4,
            "metadata_analysis": 0.2,
            "technical_analysis": 0.2,
            "artifact_detection": 0.15,
            "consistency_check": 0.05
        }
        
        # Confidence thresholds for different verdicts
        self.thresholds = {
            "real": 0.3,           # Below this = Real
            "possibly_ai": 0.7,    # Between real and this = Possibly AI
            "ai_generated": 0.7    # Above this = AI Generated
        }
    
    def fuse_results(self, detection_results: Dict[str, Any], 
                    metadata_results: Dict[str, Any],
                    custom_weights: Optional[Dict[str, float]] = None) -> Dict[str, Any]:
        """
        Fuse multiple detection results into a final verdict.
        
        Args:
            detection_results: Results from neural network detection
            metadata_results: Results from metadata analysis
            custom_weights: Optional custom weights for fusion
            
        Returns:
            Dictionary containing fused results and final verdict
        """
        try:
            # Use custom weights if provided, otherwise use defaults
            weights = custom_weights or self.default_weights
            
            # Extract individual scores
            scores = self._extract_scores(detection_results, metadata_results)
            
            # Calculate weighted fusion score
            fusion_score = self._calculate_weighted_score(scores, weights)
            
            # Determine final verdict
            verdict = self._determine_verdict(fusion_score)
            
            # Calculate confidence intervals
            confidence_intervals = self._calculate_confidence_intervals(scores)
            
            # Generate explanation
            explanation = self._generate_explanation(scores, weights, fusion_score, verdict)
            
            return {
                "fusion_score": fusion_score,
                "verdict": verdict,
                "confidence_intervals": confidence_intervals,
                "component_scores": scores,
                "weights_used": weights,
                "explanation": explanation,
                "reliability_score": self._calculate_reliability_score(scores)
            }
            
        except Exception as e:
            logger.error(f"Fusion algorithm failed: {e}")
            return {
                "fusion_score": 0.5,
                "verdict": "possibly_ai",
                "error": str(e)
            }
    
    def _extract_scores(self, detection_results: Dict[str, Any], 
                       metadata_results: Dict[str, Any]) -> Dict[str, float]:
        """Extract normalized scores from different analysis components."""
        scores = {}
        
        # Neural network score
        if "confidence_score" in detection_results:
            nn_confidence = detection_results["confidence_score"] / 100.0  # Normalize to 0-1
            is_fake = detection_results.get("verdict", "real") in ["ai_generated", "possibly_ai"]
            scores["neural_network"] = nn_confidence if is_fake else (1.0 - nn_confidence)
        else:
            scores["neural_network"] = 0.5  # Neutral if no data
        
        # Metadata analysis score
        metadata_score = self._calculate_metadata_score(metadata_results)
        scores["metadata_analysis"] = metadata_score
        
        # Technical analysis score
        technical_score = self._calculate_technical_score(detection_results)
        scores["technical_analysis"] = technical_score
        
        # Artifact detection score
        artifact_score = self._calculate_artifact_score(detection_results)
        scores["artifact_detection"] = artifact_score
        
        # Consistency check score
        consistency_score = self._calculate_consistency_score(detection_results, metadata_results)
        scores["consistency_check"] = consistency_score
        
        return scores
    
    def _calculate_metadata_score(self, metadata_results: Dict[str, Any]) -> float:
        """Calculate suspicion score based on metadata analysis."""
        if not metadata_results or "error" in metadata_results:
            return 0.5  # Neutral if no metadata available
        
        score = 0.0
        
        # Check manipulation indicators
        indicators = metadata_results.get("manipulation_indicators", [])
        if indicators:
            severity_weights = {"low": 0.1, "medium": 0.3, "high": 0.6}
            for indicator in indicators:
                severity = indicator.get("severity", "low")
                score += severity_weights.get(severity, 0.1)
        
        # Check technical analysis
        technical_analysis = metadata_results.get("technical_analysis", {})
        
        # JPEG quality analysis (for images)
        if "estimated_quality" in technical_analysis:
            quality = technical_analysis["estimated_quality"]
            if quality and quality < 60:  # Low quality might indicate recompression
                score += 0.2
        
        # Compression ratio analysis
        if "compression_ratio" in technical_analysis:
            ratio = technical_analysis["compression_ratio"]
            if ratio > 0.8:  # High compression might indicate manipulation
                score += 0.15
        
        # Missing EXIF data
        exif_data = metadata_results.get("exif_data", {})
        if not exif_data or len(exif_data) < 5:
            score += 0.1
        
        return min(score, 1.0)
    
    def _calculate_technical_score(self, detection_results: Dict[str, Any]) -> float:
        """Calculate suspicion score based on technical analysis."""
        score = 0.0
        
        # Check technical analysis from detection results
        technical_analysis = detection_results.get("details", {}).get("technical_analysis", {})
        
        # Noise level analysis
        noise_level = technical_analysis.get("noise_level", 0.0)
        if noise_level > 0.1:  # High noise might indicate processing
            score += 0.2
        
        # Edge consistency
        edge_consistency = technical_analysis.get("edge_consistency", 1.0)
        if edge_consistency < 0.3:  # Poor edge consistency
            score += 0.3
        
        # Color distribution analysis
        color_dist = technical_analysis.get("color_distribution", {})
        if color_dist:
            # Check for unusual color statistics
            for channel in ["red", "green", "blue"]:
                std_key = f"{channel}_std"
                if std_key in color_dist and color_dist[std_key] < 10:  # Very low variation
                    score += 0.1
        
        return min(score, 1.0)
    
    def _calculate_artifact_score(self, detection_results: Dict[str, Any]) -> float:
        """Calculate suspicion score based on AI artifacts."""
        artifacts = detection_results.get("details", {}).get("ai_artifacts", [])
        
        if not artifacts:
            return 0.0
        
        score = 0.0
        artifact_weights = {
            "grid_pattern": 0.4,
            "spectral_anomaly": 0.3,
            "upsampling_artifact": 0.2,
            "compression_artifact": 0.1
        }
        
        for artifact in artifacts:
            artifact_type = artifact.get("type", "unknown")
            confidence = artifact.get("confidence", 0.0)
            weight = artifact_weights.get(artifact_type, 0.1)
            
            score += weight * confidence
        
        return min(score, 1.0)
    
    def _calculate_consistency_score(self, detection_results: Dict[str, Any], 
                                   metadata_results: Dict[str, Any]) -> float:
        """Calculate consistency score between different analyses."""
        score = 0.0
        
        # Check for inconsistencies between neural network and metadata analysis
        nn_verdict = detection_results.get("verdict", "real")
        metadata_indicators = len(metadata_results.get("manipulation_indicators", []))
        
        # If neural network says fake but no metadata indicators, increase suspicion
        if nn_verdict in ["ai_generated", "possibly_ai"] and metadata_indicators == 0:
            score += 0.3
        
        # If neural network says real but many metadata indicators, increase suspicion
        if nn_verdict == "real" and metadata_indicators > 2:
            score += 0.4
        
        # Check face detection consistency (for images/videos)
        face_detected = detection_results.get("details", {}).get("face_detected", False)
        manipulation_regions = detection_results.get("details", {}).get("manipulation_regions", [])
        
        if face_detected and not manipulation_regions:
            # Face detected but no manipulation regions might indicate sophisticated deepfake
            score += 0.2
        
        return min(score, 1.0)
    
    def _calculate_weighted_score(self, scores: Dict[str, float], 
                                weights: Dict[str, float]) -> float:
        """Calculate weighted fusion score."""
        weighted_sum = 0.0
        total_weight = 0.0
        
        for component, score in scores.items():
            if component in weights:
                weight = weights[component]
                weighted_sum += score * weight
                total_weight += weight
        
        # Normalize by total weight
        if total_weight > 0:
            return weighted_sum / total_weight
        else:
            return 0.5  # Neutral if no valid weights
    
    def _determine_verdict(self, fusion_score: float) -> str:
        """Determine final verdict based on fusion score."""
        if fusion_score <= self.thresholds["real"]:
            return "real"
        elif fusion_score <= self.thresholds["possibly_ai"]:
            return "possibly_ai"
        else:
            return "ai_generated"
    
    def _calculate_confidence_intervals(self, scores: Dict[str, float]) -> Dict[str, float]:
        """Calculate confidence intervals for the prediction."""
        score_values = list(scores.values())
        
        if not score_values:
            return {"lower": 0.4, "upper": 0.6}
        
        mean_score = np.mean(score_values)
        std_score = np.std(score_values)
        
        # Calculate 95% confidence interval
        confidence_margin = 1.96 * std_score / np.sqrt(len(score_values))
        
        lower_bound = max(0.0, mean_score - confidence_margin)
        upper_bound = min(1.0, mean_score + confidence_margin)
        
        return {
            "lower": float(lower_bound),
            "upper": float(upper_bound),
            "margin": float(confidence_margin)
        }
    
    def _calculate_reliability_score(self, scores: Dict[str, float]) -> float:
        """Calculate reliability score based on agreement between components."""
        score_values = list(scores.values())
        
        if len(score_values) < 2:
            return 0.5
        
        # Calculate coefficient of variation (lower = more reliable)
        mean_score = np.mean(score_values)
        std_score = np.std(score_values)
        
        if mean_score == 0:
            return 0.5
        
        cv = std_score / mean_score
        
        # Convert to reliability score (higher = more reliable)
        reliability = max(0.0, 1.0 - cv)
        
        return float(reliability)
    
    def _generate_explanation(self, scores: Dict[str, float], weights: Dict[str, float],
                            fusion_score: float, verdict: str) -> Dict[str, Any]:
        """Generate human-readable explanation of the decision."""
        
        # Find the most influential components
        weighted_contributions = {}
        for component, score in scores.items():
            if component in weights:
                weighted_contributions[component] = score * weights[component]
        
        # Sort by contribution
        sorted_contributions = sorted(weighted_contributions.items(), 
                                    key=lambda x: x[1], reverse=True)
        
        # Generate explanation text
        explanation_parts = []
        
        if verdict == "real":
            explanation_parts.append("The content appears to be authentic based on:")
        elif verdict == "possibly_ai":
            explanation_parts.append("The content shows some signs of AI generation:")
        else:
            explanation_parts.append("The content appears to be AI-generated based on:")
        
        # Add top contributing factors
        for component, contribution in sorted_contributions[:3]:
            component_name = component.replace("_", " ").title()
            confidence_level = "high" if contribution > 0.3 else "medium" if contribution > 0.15 else "low"
            explanation_parts.append(f"• {component_name}: {confidence_level} confidence")
        
        return {
            "summary": " ".join(explanation_parts),
            "top_factors": [comp for comp, _ in sorted_contributions[:3]],
            "fusion_score_interpretation": self._interpret_fusion_score(fusion_score),
            "confidence_level": self._get_confidence_level(fusion_score, verdict)
        }
    
    def _interpret_fusion_score(self, score: float) -> str:
        """Interpret the fusion score in human terms."""
        if score <= 0.2:
            return "Very likely authentic"
        elif score <= 0.4:
            return "Likely authentic"
        elif score <= 0.6:
            return "Uncertain - requires further analysis"
        elif score <= 0.8:
            return "Likely AI-generated"
        else:
            return "Very likely AI-generated"
    
    def _get_confidence_level(self, fusion_score: float, verdict: str) -> str:
        """Get confidence level for the verdict."""
        if verdict == "real":
            confidence = 1.0 - fusion_score
        elif verdict == "ai_generated":
            confidence = fusion_score
        else:  # possibly_ai
            confidence = 0.5  # Uncertain by definition
        
        if confidence >= 0.8:
            return "High"
        elif confidence >= 0.6:
            return "Medium"
        else:
            return "Low"
    
    def update_weights(self, new_weights: Dict[str, float]):
        """Update the fusion weights."""
        # Normalize weights to sum to 1
        total_weight = sum(new_weights.values())
        if total_weight > 0:
            self.default_weights = {k: v/total_weight for k, v in new_weights.items()}
    
    def update_thresholds(self, new_thresholds: Dict[str, float]):
        """Update the decision thresholds."""
        self.thresholds.update(new_thresholds)
    
    def get_component_importance(self, detection_results: Dict[str, Any], 
                               metadata_results: Dict[str, Any]) -> Dict[str, float]:
        """Get the importance of each component for the current analysis."""
        scores = self._extract_scores(detection_results, metadata_results)
        
        # Calculate importance based on how much each component deviates from neutral (0.5)
        importance = {}
        for component, score in scores.items():
            deviation = abs(score - 0.5)
            importance[component] = deviation * 2  # Scale to 0-1
        
        return importance
