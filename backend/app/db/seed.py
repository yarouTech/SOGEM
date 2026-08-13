import json
from pathlib import Path
from sqlalchemy.orm import Session
from app.models.site_content import SiteContent

DEFAULT_SITE_PATH = Path(__file__).resolve().parents[1] / "data" / "default_site.json"

def seed_default_site(db: Session) -> None:
    if db.get(SiteContent, 1):
        return
    site = json.loads(DEFAULT_SITE_PATH.read_text(encoding="utf-8"))
    db.add(SiteContent(id=1, data=site))
    db.commit()
