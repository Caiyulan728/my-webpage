from sqlalchemy import ForeignKey, String, Text
from sqlalchemy.orm import Mapped, mapped_column, relationship

from app.db.base import Base


class FriendBindingMock(Base):
    __tablename__ = "friend_bindings_mock"

    id: Mapped[int] = mapped_column(primary_key=True, index=True)
    user_id: Mapped[int] = mapped_column(ForeignKey("users.id"), nullable=False, index=True)
    friend_name: Mapped[str] = mapped_column(String(60), nullable=False)
    mood_status: Mapped[str] = mapped_column(String(90), nullable=False)
    message: Mapped[str] = mapped_column(Text, nullable=False)
    badge: Mapped[str] = mapped_column(String(40), nullable=False)

    user = relationship("User", back_populates="friend_bindings")
