from backend.services.retrieval_service import RetrievalService
from backend.services.llm_service import LLMService


class RAGService:

    @staticmethod
    async def ask(question: str):

        docs = RetrievalService.search(
            question
        )

        context = "\n\n".join(docs)

        prompt = f"""
You are a helpful assistant.

Answer ONLY using the provided context.

If the answer is not present in the context, say:
I could not find this information in the uploaded document.

Context:
{context}

Question:
{question}
"""

        llm = LLMService.get_llm()

        response = llm.invoke(prompt)

        return response.content