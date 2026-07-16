from pydantic import BaseModel


class DocumentResponse(BaseModel):

    id: int
    filename: str
    total_chunks: int

    class Config:
        from_attributes = True