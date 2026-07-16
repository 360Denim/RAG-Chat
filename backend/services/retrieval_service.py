from sqlalchemy import text

from backend.database.database import SessionLocal
from backend.services.embedding_service import EmbeddingService


class RetrievalService:

    @staticmethod
    def search(
        question: str,
        k: int = 4
    ):

        db = SessionLocal()

        embeddings = EmbeddingService.get_embeddings()

        query_vector = embeddings.embed_query(
            question
        )

        sql = text("""
        SELECT content
        FROM chunks
        ORDER BY embedding <=> :embedding
        LIMIT :limit
        """)

        rows = db.execute(
            sql,
            {
                "embedding": str(query_vector),
                "limit": k
            }
        ).fetchall()

        db.close()

        return [row[0] for row in rows]