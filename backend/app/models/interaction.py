from datetime import datetime

from sqlalchemy import DateTime, Integer, String, Text
from sqlalchemy.orm import Mapped, mapped_column

from app.database.base import Base


class Interaction(Base):
    __tablename__ = "interactions"

    id: Mapped[int] = mapped_column(Integer, primary_key=True, index=True)

    hcp_name: Mapped[str] = mapped_column(String(255))

    interaction_type: Mapped[str] = mapped_column(String(100))

    interaction_date: Mapped[str] = mapped_column(String(50))

    topics_discussed: Mapped[str] = mapped_column(Text)

    materials_shared: Mapped[str] = mapped_column(Text)

    sentiment: Mapped[str] = mapped_column(String(50))

    outcomes: Mapped[str] = mapped_column(Text)

    follow_up: Mapped[str] = mapped_column(Text)

    created_at: Mapped[datetime] = mapped_column(
        DateTime,
        default=datetime.utcnow,
    )