from sqlalchemy.orm import Session

from app.db.base import Base
from app.db.session import engine
from app.models.friend_binding_mock import FriendBindingMock
from app.models.user import User


def create_tables() -> None:
    Base.metadata.create_all(bind=engine)


def ensure_default_data(db: Session) -> None:
    user = db.query(User).filter(User.id == 1).first()
    if not user:
        user = User(id=1, nickname="栖光旅人")
        db.add(user)
        db.flush()

    existing_friends = db.query(FriendBindingMock).filter(FriendBindingMock.user_id == user.id).count()
    if existing_friends == 0:
        db.add_all(
            [
                FriendBindingMock(
                    user_id=user.id,
                    friend_name="小星",
                    mood_status="想给你一点安静陪伴",
                    message="今天也辛苦了。你不必马上好起来，先被好好接住就很好。",
                    badge="夜航者",
                ),
                FriendBindingMock(
                    user_id=user.id,
                    friend_name="暮云",
                    mood_status="在听",
                    message="如果你愿意，可以把最重的那件事说一句给我听，我会在这里。",
                    badge="慢呼吸伙伴",
                ),
                FriendBindingMock(
                    user_id=user.id,
                    friend_name="晨曦",
                    mood_status="给你一点亮度",
                    message="你走过的路都算数。哪怕今天只前进一厘米，也值得被看见。",
                    badge="微光收藏家",
                ),
            ]
        )
    db.commit()
