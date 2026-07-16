"use client";

import { useEffect, useState } from "react";
import axios from "axios";
import { FileText, Trash2 } from "lucide-react";

interface Document {
  id: number;
  filename: string;
  total_chunks: number;
}

export default function DocumentsPanel() {
  const [documents, setDocuments] = useState<Document[]>([]);
  const [loading, setLoading] = useState(false);

  const fetchDocuments = async () => {
    try {
      setLoading(true);

      const response = await axios.get(
        "http://localhost:8000/api/documents"
      );

      setDocuments(response.data);
    } catch (error) {
      console.error("Error fetching documents:", error);
    } finally {
      setLoading(false);
    }
  };

  const deleteDocument = async (
    documentId: number
  ) => {
    const confirmed = window.confirm(
      "Are you sure you want to delete this document?"
    );

    if (!confirmed) return;

    try {
      await axios.delete(
        `http://localhost:8000/api/documents/${documentId}`
      );

      await fetchDocuments();
    } catch (error) {
      console.error("Error deleting document:", error);

      alert("Failed to delete document");
    }
  };

  useEffect(() => {
    const loadDocuments = async () => {
      await fetchDocuments();
    };

    loadDocuments();
  }, []);

  return (
    <div className="p-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">
          Documents
        </h1>

        <p className="text-slate-400 mt-2">
          View and manage uploaded PDFs
        </p>
      </div>

      {loading ? (
        <div className="text-slate-400">
          Loading documents...
        </div>
      ) : documents.length === 0 ? (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-10 text-center">
          <p className="text-slate-400">
            No documents uploaded yet
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          {documents.map((doc) => (
            <div
              key={doc.id}
              className="bg-slate-900 border border-slate-800 rounded-2xl p-5 flex items-center justify-between hover:border-slate-700 transition"
            >
              <div className="flex items-center gap-4">
                <div className="bg-blue-500/10 p-3 rounded-xl">
                  <FileText
                    className="text-blue-500"
                    size={22}
                  />
                </div>

                <div>
                  <h3 className="text-white font-medium">
                    {doc.filename}
                  </h3>

                  <p className="text-sm text-slate-400">
                    {doc.total_chunks} chunks
                  </p>
                </div>
              </div>

              <button
                onClick={() =>
                  deleteDocument(doc.id)
                }
                className="p-3 rounded-xl hover:bg-red-500/10 transition"
              >
                <Trash2
                  className="text-red-500"
                  size={20}
                />
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}