"use client";

import { useState } from "react";
import axios from "axios";
import { Upload, FileText, CheckCircle } from "lucide-react";

export default function UploadPanel() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);
  const [success, setSuccess] = useState(false);

  const uploadDocument = async () => {
    if (!file) {
      alert("Please select a PDF file");
      return;
    }

    try {
      setUploading(true);
      setSuccess(false);

      const formData = new FormData();

      formData.append("file", file);

      await axios.post(
        "http://localhost:8000/api/upload",
        formData,
        {
          headers: {
            "Content-Type": "multipart/form-data",
          },
        }
      );

      setSuccess(true);
      setFile(null);
    } catch (error) {
      console.error(error);
      alert("Failed to upload document");
    } finally {
      setUploading(false);
    }
  };

  return (
    <div className="p-10">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white">
          Upload Document
        </h1>

        <p className="text-slate-400 mt-2">
          Upload PDF files to your RAG knowledge base
        </p>
      </div>

      <div className="max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl p-8">

        <label className="flex flex-col items-center justify-center border-2 border-dashed border-slate-700 rounded-2xl p-10 cursor-pointer hover:border-blue-500 transition">

          <Upload
            size={48}
            className="text-blue-500"
          />

          <p className="text-white mt-4 font-medium">
            Click to select a PDF
          </p>

          <p className="text-slate-400 text-sm mt-2">
            Only PDF files are supported
          </p>

          <input
            type="file"
            accept=".pdf"
            hidden
            onChange={(e) =>
              setFile(
                e.target.files?.[0] || null
              )
            }
          />
        </label>

        {file && (
          <div className="mt-6 flex items-center gap-3 bg-slate-800 p-4 rounded-xl">
            <FileText
              className="text-blue-500"
              size={22}
            />

            <div>
              <p className="text-white">
                {file.name}
              </p>

              <p className="text-slate-400 text-sm">
                {(file.size / 1024 / 1024).toFixed(2)} MB
              </p>
            </div>
          </div>
        )}

        {success && (
          <div className="mt-6 flex items-center gap-2 text-green-500">
            <CheckCircle size={20} />

            <span>
              Document uploaded successfully
            </span>
          </div>
        )}

        <button
          onClick={uploadDocument}
          disabled={!file || uploading}
          className="mt-6 w-full bg-blue-600 hover:bg-blue-700 disabled:bg-slate-700 text-white py-3 rounded-xl transition"
        >
          {uploading
            ? "Uploading..."
            : "Upload Document"}
        </button>

      </div>
    </div>
  );
}