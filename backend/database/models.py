from sqlalchemy import Column
from sqlalchemy import Integer
from sqlalchemy import String
from sqlalchemy import ForeignKey
from sqlalchemy import Text
from sqlalchemy.orm import relationship

from pgvector.sqlalchemy import Vector

from backend.database.database import Base


class Document(Base):

    __tablename__ = "documents"

    id = Column(
        Integer,
        primary_key=True
    )

    filename = Column(String)

    total_chunks = Column(Integer)

    chunks = relationship(
        "Chunk",
        cascade="all, delete"
    )


class Chunk(Base):

    __tablename__ = "chunks"

    id = Column(
        Integer,
        primary_key=True
    )

    document_id = Column(
        Integer,
        ForeignKey("documents.id")
    )

    content = Column(Text)

    embedding = Column(
        Vector(384)
    )

    document = relationship(
        "Document",
        back_populates="chunks"
    )