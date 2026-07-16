from langchain_text_splitters import RecursiveCharacterTextSplitter
from backend.services.embedding_service import EmbeddingService
from backend.database.database import SessionLocal
from backend.database.models import Chunk

class ChunkService:

    @staticmethod
    def create_chunks(text: str):

        splitter = RecursiveCharacterTextSplitter(
            chunk_size=1000,
            chunk_overlap=200
        )

        chunks = splitter.split_text(text)

        return chunks
    
    @staticmethod
    def save_chunks(
        document_id: int,
        chunks: list[str]
    ):

        db = SessionLocal()

        embeddings = EmbeddingService.get_embeddings()

        for chunk in chunks:

            vector = embeddings.embed_query(
                chunk
            )

            db_chunk = Chunk(
                document_id=document_id,
                content=chunk,
                embedding=vector
            )

            db.add(db_chunk)

        db.commit()
        db.close()