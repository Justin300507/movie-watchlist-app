import builtins
from sqlalchemy import Column, Integer, String, Boolean, ForeignKey
from app.database import Base

class Movy(Base):
    __tablename__ = 'movies'
    __table_args__ = {"extend_existing": True}

    id = Column(Integer, primary_key=True, index=True, nullable=False)
    title = Column(String, nullable=False)
    genre = Column(String, nullable=False)
    rating = Column(Integer)
    watch_status = Column(Boolean, nullable=False)
    user_id = Column(Integer, ForeignKey('users.id'), nullable=False)

    @builtins.property
    def user(self):
        from sqlalchemy import inspect as _sa_inspect
        _sess = _sa_inspect(self).session
        if _sess is None or self.user_id is None:
            return None
        from app.models.users import User
        return _sess.query(User).get(self.user_id)
