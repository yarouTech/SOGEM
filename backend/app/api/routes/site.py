from typing import Any
from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session
from app.api.deps import require_admin
from app.db.session import get_db
from app.models.site_content import SiteContent

router = APIRouter(prefix="/site", tags=["site"])

@router.get("")
def get_site(db: Session = Depends(get_db)):
    row = db.get(SiteContent, 1)
    return {"site": row.data if row else {}}

@router.put("", dependencies=[Depends(require_admin)])
def update_site(site: dict[str, Any], db: Session = Depends(get_db)):
    row = db.get(SiteContent, 1)
    if row is None:
        row = SiteContent(id=1, data=site)
        db.add(row)
    else:
        row.data = site
    db.commit()
    db.refresh(row)
    return {"site": row.data}
