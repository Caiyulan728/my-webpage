from pydantic import BaseModel


class FriendMockSchema(BaseModel):
    id: int
    friend_name: str
    mood_status: str
    message: str
    badge: str
