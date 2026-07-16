# KnowledgeHub AI

AI-powered Multi-Document RAG (Retrieval-Augmented Generation) Platform built with FastAPI, LangChain, PostgreSQL + pgvector, Groq LLM, and Next.js.

## Features

* Upload and process PDF documents
* Extract text from PDFs
* Intelligent text chunking
* Generate embeddings using Sentence Transformers
* Store embeddings in PostgreSQL with pgvector
* Semantic search across multiple documents
* AI-powered chat using Groq LLM
* Document management (list and delete documents)
* Modern Next.js frontend
* Source-aware Retrieval-Augmented Generation (RAG)

---

## Tech Stack

### Backend

* FastAPI
* LangChain
* PostgreSQL
* pgvector
* SQLAlchemy
* Groq
* Sentence Transformers
* PyPDF

### Frontend

* Next.js 15
* TypeScript
* Tailwind CSS
* Axios
* Lucide React

### AI Stack

* all-MiniLM-L6-v2 Embedding Model
* Groq LLM
* Retrieval-Augmented Generation (RAG)

---

## Architecture

```text
PDF Upload
     │
     ▼
Text Extraction
     │
     ▼
Chunking
     │
     ▼
Embeddings
     │
     ▼
PostgreSQL + pgvector
     │
     ▼
Semantic Retrieval
     │
     ▼
Groq LLM
     │
     ▼
Answer Generation
```

---

## Project Structure

```text
knowledgehub-ai/
│
├── backend/
│   ├── api/
│   ├── database/
│   ├── models/
│   ├── schemas/
│   ├── services/
│   ├── main.py
│   └── config.py
│
├── frontend/
│   ├── app/
│   ├── components/
│   └── services/
│
└── README.md
```

---

## Prerequisites

* Python 3.11+
* Node.js 20+
* PostgreSQL
* Docker Desktop
* Groq API Key

---

## Backend Setup

### Clone Repository

```bash
git clone https://github.com/your-username/knowledgehub-ai.git

cd knowledgehub-ai
```

### Create Virtual Environment

```bash
uv venv

source .venv/bin/activate
```

### Install Dependencies

```bash
uv sync
```

or

```bash
pip install -r requirements.txt
```

---

## PostgreSQL + pgvector Setup

### Run PostgreSQL Container

```bash
docker run -d \
--name rag-postgres \
-p 5432:5432 \
-e POSTGRES_USER=postgres \
-e POSTGRES_PASSWORD=postgres \
-e POSTGRES_DB=ragdb \
pgvector/pgvector:pg17
```

### Connect to PostgreSQL

```bash
docker exec -it rag-postgres psql -U postgres -d ragdb
```

### Enable pgvector

```sql
CREATE EXTENSION IF NOT EXISTS vector;
```

Verify:

```sql
\dx
```

You should see:

```text
vector
```

---

## Environment Variables

Create a `.env` file inside the backend folder.

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/ragdb

GROQ_API_KEY=your_groq_api_key

MODEL_NAME=llama3-8b-8192
```

---

## Run Backend

```bash
uv run uvicorn backend.main:app --reload
```

Backend URL:

```text
http://localhost:8000
```

Swagger Docs:

```text
http://localhost:8000/docs
```

---

## Frontend Setup

Navigate to frontend:

```bash
cd frontend
```

Install dependencies:

```bash
npm install
```

Run application:

```bash
npm run dev
```

Frontend URL:

```text
http://localhost:3000
```

---

## API Endpoints

### Upload Document

```http
POST /api/upload
```

Upload a PDF and generate embeddings.

---

### List Documents

```http
GET /api/documents
```

Returns all uploaded documents.

---

### Delete Document

```http
DELETE /api/documents/{document_id}
```

Deletes document and associated chunks.

---

### Chat

```http
POST /api/chat
```

Request:

```json
{
  "question": "What skills does the candidate have?"
}
```

Response:

```json
{
  "answer": "The candidate has experience in React, Next.js, and FastAPI."
}
```

---

## Database Schema

### Documents

```sql
documents
```

| Column       | Type    |
| ------------ | ------- |
| id           | Integer |
| filename     | String  |
| total_chunks | Integer |

---

### Chunks

```sql
chunks
```

| Column      | Type        |
| ----------- | ----------- |
| id          | Integer     |
| document_id | Integer     |
| content     | Text        |
| embedding   | Vector(384) |

---

## Future Enhancements

* Multi-user authentication
* Chat history persistence
* Streaming responses
* Source citations
* Agentic AI workflow
* Hybrid search (Keyword + Vector)
* Document tagging
* OCR support
* Multi-file upload
* OpenAI and Gemini support
* Kubernetes deployment

---

This project demonstrates:

* Retrieval-Augmented Generation (RAG)
* Vector Databases
* PostgreSQL + pgvector
* FastAPI
* LangChain
* LLM Integration
* Semantic Search
* AI Application Development
* Full-Stack Development
* Modern React/Next.js Architecture

---

## Author

**Denim Kumawat**

Senior Frontend Engineer | AI & Full-Stack Developer

GitHub: https://github.com/360Denim

---

## License

MIT License
