from langchain_huggingface import HuggingFaceEmbeddings


class EmbeddingService:

    _embeddings = None

    @classmethod
    def get_embeddings(cls):

        if cls._embeddings is None:

            cls._embeddings = HuggingFaceEmbeddings(
                model_name="sentence-transformers/all-MiniLM-L6-v2"
            )

        return cls._embeddings