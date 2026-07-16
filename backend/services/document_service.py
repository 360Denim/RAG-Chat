from backend.database.database import SessionLocal
from backend.database.models import Document


class DocumentService:

    @staticmethod
    def create_document(
        filename: str,
        total_chunks: int
    ):

        db = SessionLocal()

        document = Document(
            filename=filename,
            total_chunks=total_chunks
        )

        db.add(document)
        db.commit()
        db.refresh(document)

        db.close()

        return document
    
    @staticmethod
    def get_all_documents():

        db = SessionLocal()

        documents = db.query(
            Document
        ).all()

        db.close()

        return documents

    @staticmethod
    def delete_document(
        document_id: int
    ):

        db = SessionLocal()

        document = db.query(
            Document
        ).filter(
            Document.id == document_id
        ).first()

        if not document:
            db.close()
            return

        db.delete(document)

        db.commit()
        db.close()