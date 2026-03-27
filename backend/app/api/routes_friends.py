from fastapi import APIRouter, Depends
from sqlalchemy.orm import Session

from app.core.response import success_response
from app.db.session import get_db
from app.models.friend_binding_mock import FriendBindingMock

router = APIRouter()


@router.get("/api/friends/mock")
def get_friends_mock(db: Session = Depends(get_db)):
    friends = db.query(FriendBindingMock).filter(FriendBindingMock.user_id == 1).all()
    payload = [
        {
            "id": item.id,
            "friendName": item.friend_name,
            "moodStatus": item.mood_status,
            "message": item.message,
            "badge": item.badge,
        }
        for item in friends
    ]
    return success_response(data=payload, message="friends fetched")
