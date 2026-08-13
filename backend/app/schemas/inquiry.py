from typing import Literal
from pydantic import BaseModel, Field

class InquiryCreate(BaseModel):
    name: str = Field(min_length=2, max_length=120)
    phone: str = Field(min_length=4, max_length=60)
    email: str | None = Field(default=None, max_length=180)
    projectType: str | None = Field(default=None, max_length=120)
    message: str | None = Field(default=None, max_length=5000)

class InquiryPatch(BaseModel):
    status: Literal["new", "contacted", "closed"]
