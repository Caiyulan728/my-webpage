from typing import Any

from pydantic import BaseModel


class Envelope(BaseModel):
    success: bool
    message: str
    data: Any
