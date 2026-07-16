from fastapi import APIRouter

from backend.schemas.chat import ChatRequest
from backend.services.rag_service import RAGService

router = APIRouter(
    prefix="/api/chat",
    tags=["Chat"]
)

@router.post("/")
async def chat(
    request: ChatRequest
):
    answer = await RAGService.ask(
        request.question
    )

    return {
        "answer": answer
    }