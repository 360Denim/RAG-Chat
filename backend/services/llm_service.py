from langchain_groq import ChatGroq
from backend.config import settings


class LLMService:

    @staticmethod
    def get_llm():

        return ChatGroq(
            model=settings.MODEL_NAME,
            groq_api_key=settings.GROQ_API_KEY
        )