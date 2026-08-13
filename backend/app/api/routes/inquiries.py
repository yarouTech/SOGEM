from uuid import UUID
from fastapi import APIRouter, Depends, HTTPException, Response, status
from sqlalchemy import select
from sqlalchemy.orm import Session
from app.api.deps import require_admin
from app.db.session import get_db
from app.models.inquiry import Inquiry
from app.schemas.inquiry import InquiryCreate, InquiryPatch

router = APIRouter(prefix="/inquiries", tags=["inquiries"])

def serialize(item: Inquiry) -> dict:
    return {
        "id": str(item.id),
        "name": item.name,
        "phone": item.phone,
        "email": item.email,
        "projectType": item.project_type,
        "message": item.message,
        "status": item.status,
        "createdAt": item.created_at.isoformat() if item.created_at else None,
        "updatedAt": item.updated_at.isoformat() if item.updated_at else None,
    }

@router.post("", status_code=status.HTTP_201_CREATED)
def create_inquiry(payload: InquiryCreate, db: Session = Depends(get_db)):
    item = Inquiry(
        name=payload.name.strip(),
        phone=payload.phone.strip(),
        email=payload.email.strip() if payload.email else None,
        project_type=payload.projectType.strip() if payload.projectType else None,
        message=payload.message.strip() if payload.message else None,
    )
    db.add(item)
    db.commit()
    db.refresh(item)
    return {"inquiry": serialize(item)}

@router.get("", dependencies=[Depends(require_admin)])
def list_inquiries(db: Session = Depends(get_db)):
    rows = db.scalars(select(Inquiry).order_by(Inquiry.created_at.desc())).all()
    return {"inquiries": [serialize(row) for row in rows]}

@router.patch("/{inquiry_id}", dependencies=[Depends(require_admin)])
def update_inquiry(inquiry_id: UUID, payload: InquiryPatch, db: Session = Depends(get_db)):
    item = db.get(Inquiry, inquiry_id)
    if not item:
        raise HTTPException(status_code=404, detail="Inquiry not found")
    item.status = payload.status
    db.commit()
    db.refresh(item)
    return {"inquiry": serialize(item)}

@router.delete("/{inquiry_id}", status_code=status.HTTP_204_NO_CONTENT, dependencies=[Depends(require_admin)])
def delete_inquiry(inquiry_id: UUID, db: Session = Depends(get_db)):
    item = db.get(Inquiry, inquiry_id)
    if not item:
        raise HTTPException(status_code=404, detail="Inquiry not found")
    db.delete(item)
    db.commit()
    return Response(status_code=status.HTTP_204_NO_CONTENT)
