import os
import hashlib
from datetime import datetime
from typing import Optional
from fastapi import APIRouter, Depends, HTTPException, BackgroundTasks
from fastapi.responses import FileResponse
from sqlalchemy.orm import Session
from pydantic import BaseModel
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image
from reportlab.lib.styles import getSampleStyleSheet, ParagraphStyle
from reportlab.lib.units import inch
from reportlab.lib import colors
import qrcode
from io import BytesIO

from ...core.database import get_db
from ...core.security import get_current_active_user
from ...core.config import settings
from ...models.models import User, MediaAnalysis, Report

router = APIRouter()

# Pydantic models
class ReportResponse(BaseModel):
    report_id: int
    analysis_id: int
    pdf_path: str
    hash_value: str
    download_url: str
    created_at: datetime

class ReportRequest(BaseModel):
    analysis_id: int
    include_metadata: bool = True
    include_heatmap: bool = True

def generate_qr_code(data: str) -> str:
    """Generate QR code for verification."""
    qr = qrcode.QRCode(version=1, box_size=10, border=5)
    qr.add_data(data)
    qr.make(fit=True)
    
    img = qr.make_image(fill_color="black", back_color="white")
    qr_path = os.path.join(settings.UPLOAD_DIR, f"qr_{hashlib.md5(data.encode()).hexdigest()}.png")
    img.save(qr_path)
    return qr_path

def create_pdf_report(analysis: MediaAnalysis, report_hash: str) -> str:
    """Create PDF authenticity report."""
    
    # Create PDF file path
    pdf_filename = f"report_{report_hash}.pdf"
    pdf_path = os.path.join(settings.UPLOAD_DIR, pdf_filename)
    
    # Create PDF document
    doc = SimpleDocTemplate(pdf_path, pagesize=letter)
    styles = getSampleStyleSheet()
    story = []
    
    # Custom styles
    title_style = ParagraphStyle(
        'CustomTitle',
        parent=styles['Heading1'],
        fontSize=24,
        spaceAfter=30,
        textColor=colors.HexColor('#1e3a8a'),
        alignment=1  # Center alignment
    )
    
    heading_style = ParagraphStyle(
        'CustomHeading',
        parent=styles['Heading2'],
        fontSize=16,
        spaceAfter=12,
        textColor=colors.HexColor('#2563eb')
    )
    
    # Title
    story.append(Paragraph("TrueLens AI Detection Report", title_style))
    story.append(Spacer(1, 20))
    
    # Report header
    story.append(Paragraph("Digital Authenticity Certificate", heading_style))
    
    # Basic information table
    basic_info = [
        ['Report ID:', str(analysis.id)],
        ['File Name:', analysis.original_filename],
        ['Media Type:', analysis.media_type.value.title()],
        ['File Size:', f"{analysis.file_size / 1024:.2f} KB"],
        ['Analysis Date:', analysis.created_at.strftime("%Y-%m-%d %H:%M:%S UTC")],
        ['File Hash (SHA-256):', analysis.file_hash],
    ]
    
    basic_table = Table(basic_info, colWidths=[2*inch, 4*inch])
    basic_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#f3f4f6')),
        ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
        ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
        ('FONTNAME', (1, 0), (1, -1), 'Helvetica'),
        ('FONTSIZE', (0, 0), (-1, -1), 10),
        ('GRID', (0, 0), (-1, -1), 1, colors.black),
        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
    ]))
    
    story.append(basic_table)
    story.append(Spacer(1, 20))
    
    # Detection results
    story.append(Paragraph("Detection Results", heading_style))
    
    if analysis.is_completed and analysis.confidence_score is not None:
        # Verdict styling based on result
        verdict_color = colors.green
        if analysis.verdict.value == 'ai_generated':
            verdict_color = colors.red
        elif analysis.verdict.value == 'possibly_ai':
            verdict_color = colors.orange
        
        verdict_text = analysis.verdict.value.replace('_', ' ').title()
        confidence_text = f"{analysis.confidence_score:.1f}%"
        
        results_info = [
            ['Confidence Score:', confidence_text],
            ['Verdict:', verdict_text],
            ['Processing Time:', f"{analysis.processing_time:.2f} seconds" if analysis.processing_time else "N/A"],
        ]
        
        results_table = Table(results_info, colWidths=[2*inch, 4*inch])
        results_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#f3f4f6')),
            ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
            ('TEXTCOLOR', (1, 2), (1, 2), verdict_color),  # Verdict row
            ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
            ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
            ('FONTNAME', (1, 0), (1, -1), 'Helvetica'),
            ('FONTNAME', (1, 2), (1, 2), 'Helvetica-Bold'),  # Verdict row bold
            ('FONTSIZE', (0, 0), (-1, -1), 10),
            ('GRID', (0, 0), (-1, -1), 1, colors.black),
            ('VALIGN', (0, 0), (-1, -1), 'TOP'),
        ]))
        
        story.append(results_table)
        story.append(Spacer(1, 20))
        
        # Detailed analysis
        if analysis.result_json:
            story.append(Paragraph("Detailed Analysis", heading_style))
            
            details = analysis.result_json
            if isinstance(details, dict):
                detail_items = []
                for key, value in details.items():
                    if isinstance(value, (int, float)):
                        value = f"{value:.3f}" if isinstance(value, float) else str(value)
                    detail_items.append([key.replace('_', ' ').title() + ':', str(value)])
                
                if detail_items:
                    details_table = Table(detail_items, colWidths=[2*inch, 4*inch])
                    details_table.setStyle(TableStyle([
                        ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#f3f4f6')),
                        ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
                        ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                        ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
                        ('FONTNAME', (1, 0), (1, -1), 'Helvetica'),
                        ('FONTSIZE', (0, 0), (-1, -1), 9),
                        ('GRID', (0, 0), (-1, -1), 1, colors.black),
                        ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                    ]))
                    story.append(details_table)
                    story.append(Spacer(1, 20))
    else:
        story.append(Paragraph("Analysis in progress or failed.", styles['Normal']))
        story.append(Spacer(1, 20))
    
    # Metadata
    if analysis.metadata_json:
        story.append(Paragraph("File Metadata", heading_style))
        
        metadata = analysis.metadata_json
        if isinstance(metadata, dict):
            metadata_items = []
            for key, value in metadata.items():
                metadata_items.append([key.replace('_', ' ').title() + ':', str(value)])
            
            if metadata_items:
                metadata_table = Table(metadata_items, colWidths=[2*inch, 4*inch])
                metadata_table.setStyle(TableStyle([
                    ('BACKGROUND', (0, 0), (0, -1), colors.HexColor('#f3f4f6')),
                    ('TEXTCOLOR', (0, 0), (-1, -1), colors.black),
                    ('ALIGN', (0, 0), (-1, -1), 'LEFT'),
                    ('FONTNAME', (0, 0), (0, -1), 'Helvetica-Bold'),
                    ('FONTNAME', (1, 0), (1, -1), 'Helvetica'),
                    ('FONTSIZE', (0, 0), (-1, -1), 9),
                    ('GRID', (0, 0), (-1, -1), 1, colors.black),
                    ('VALIGN', (0, 0), (-1, -1), 'TOP'),
                ]))
                story.append(metadata_table)
                story.append(Spacer(1, 20))
    
    # QR Code for verification
    story.append(Paragraph("Verification", heading_style))
    
    verification_url = f"https://truelens.ai/verify/{report_hash}"
    qr_path = generate_qr_code(verification_url)
    
    try:
        qr_image = Image(qr_path, width=1.5*inch, height=1.5*inch)
        story.append(qr_image)
    except:
        pass  # Skip QR code if generation fails
    
    story.append(Paragraph(f"Verification URL: {verification_url}", styles['Normal']))
    story.append(Spacer(1, 20))
    
    # Footer
    story.append(Paragraph("Security Notice", heading_style))
    story.append(Paragraph(
        "This report was generated by TrueLens AI Detection System. "
        "The analysis is based on machine learning models and should be used as guidance only. "
        "For critical decisions, please consult with digital forensics experts.",
        styles['Normal']
    ))
    
    story.append(Spacer(1, 20))
    story.append(Paragraph(
        f"Report generated on {datetime.utcnow().strftime('%Y-%m-%d %H:%M:%S')} UTC",
        styles['Normal']
    ))
    
    # Build PDF
    doc.build(story)
    
    # Clean up QR code file
    try:
        os.remove(qr_path)
    except:
        pass
    
    return pdf_path

@router.post("/generate/{analysis_id}", response_model=ReportResponse)
async def generate_report(
    analysis_id: int,
    background_tasks: BackgroundTasks,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Generate PDF authenticity report for an analysis."""
    
    # Get analysis
    analysis = db.query(MediaAnalysis).filter(
        MediaAnalysis.id == analysis_id,
        MediaAnalysis.user_id == current_user.id
    ).first()
    
    if not analysis:
        raise HTTPException(status_code=404, detail="Analysis not found")
    
    # Check if report already exists
    existing_report = db.query(Report).filter(
        Report.media_id == analysis_id,
        Report.user_id == current_user.id
    ).first()
    
    if existing_report:
        return ReportResponse(
            report_id=existing_report.id,
            analysis_id=analysis_id,
            pdf_path=existing_report.pdf_path,
            hash_value=existing_report.hash_value,
            download_url=f"/reports/download/{existing_report.hash_value}",
            created_at=existing_report.created_at
        )
    
    # Generate report hash
    report_data = f"{analysis_id}_{current_user.id}_{datetime.utcnow().isoformat()}"
    report_hash = hashlib.sha256(report_data.encode()).hexdigest()
    
    # Create PDF report
    pdf_path = create_pdf_report(analysis, report_hash)
    
    # Save report record
    report = Report(
        user_id=current_user.id,
        media_id=analysis_id,
        pdf_path=pdf_path,
        hash_value=report_hash,
        qr_code_data=f"https://truelens.ai/verify/{report_hash}"
    )
    
    db.add(report)
    db.commit()
    db.refresh(report)
    
    return ReportResponse(
        report_id=report.id,
        analysis_id=analysis_id,
        pdf_path=pdf_path,
        hash_value=report_hash,
        download_url=f"/reports/download/{report_hash}",
        created_at=report.created_at
    )

@router.get("/download/{report_hash}")
async def download_report(
    report_hash: str,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """Download PDF report by hash."""
    
    report = db.query(Report).filter(
        Report.hash_value == report_hash,
        Report.user_id == current_user.id
    ).first()
    
    if not report:
        raise HTTPException(status_code=404, detail="Report not found")
    
    if not os.path.exists(report.pdf_path):
        raise HTTPException(status_code=404, detail="Report file not found")
    
    return FileResponse(
        path=report.pdf_path,
        filename=f"truelens_report_{report_hash[:8]}.pdf",
        media_type="application/pdf"
    )

@router.get("/verify/{report_hash}")
async def verify_report(report_hash: str, db: Session = Depends(get_db)):
    """Verify report authenticity (public endpoint)."""
    
    report = db.query(Report).filter(Report.hash_value == report_hash).first()
    
    if not report:
        return {"valid": False, "message": "Report not found"}
    
    analysis = db.query(MediaAnalysis).filter(MediaAnalysis.id == report.media_id).first()
    
    return {
        "valid": True,
        "report_id": report.id,
        "analysis_id": report.media_id,
        "file_name": analysis.original_filename if analysis else "Unknown",
        "media_type": analysis.media_type.value if analysis else "Unknown",
        "generated_at": report.created_at,
        "message": "Report is authentic and verified"
    }

@router.get("/list")
async def list_reports(
    skip: int = 0,
    limit: int = 20,
    current_user: User = Depends(get_current_active_user),
    db: Session = Depends(get_db)
):
    """List user's reports."""
    
    reports = db.query(Report).filter(
        Report.user_id == current_user.id
    ).order_by(Report.created_at.desc()).offset(skip).limit(limit).all()
    
    result = []
    for report in reports:
        analysis = db.query(MediaAnalysis).filter(MediaAnalysis.id == report.media_id).first()
        result.append({
            "report_id": report.id,
            "analysis_id": report.media_id,
            "hash_value": report.hash_value,
            "file_name": analysis.original_filename if analysis else "Unknown",
            "media_type": analysis.media_type.value if analysis else "Unknown",
            "download_url": f"/reports/download/{report.hash_value}",
            "created_at": report.created_at
        })
    
    return result
