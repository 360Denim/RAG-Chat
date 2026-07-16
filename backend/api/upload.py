from fastapi import APIRouter
from fastapi import UploadFile
from fastapi import File

from backend.services.pdf_service import PDFService
from backend.services.chunk_service import ChunkService
from backend.services.document_service import DocumentService

router = APIRouter(
    prefix="/api/upload",
    tags=["Upload"]
)


@router.post("/")
async def upload_pdf(
    file: UploadFile = File(...)
):

    text = PDFService.extract_text(file)

    chunks = ChunkService.create_chunks(text)

    document = DocumentService.create_document(
        filename=file.filename,
        total_chunks=len(chunks)
    )

    ChunkService.save_chunks(
    document.id,
    chunks
)

    return {
        "message": "PDF uploaded successfully",
        "document_id": document.id,
        "filename": document.filename,
        "chunks": len(chunks)
    }