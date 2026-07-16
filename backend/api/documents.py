from fastapi import APIRouter

from backend.services.document_service import DocumentService
from backend.schemas.document import DocumentResponse

router = APIRouter(
    prefix="/api/documents",
    tags=["Documents"]
)

@router.get(
    "/",
    response_model=list[DocumentResponse]
)
async def get_documents():

    documents = DocumentService.get_all_documents()

    return documents


@router.delete("/{document_id}")
async def delete_document(
    document_id: int
):

    DocumentService.delete_document(
        document_id
    )

    return {
        "message": "Document deleted"
    }