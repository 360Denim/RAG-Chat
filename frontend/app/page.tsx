"use client";

import { useState } from "react";
import Sidebar from "./components/Sidebar";
import UploadPanel from "./components/UploadPanel";
import DocumentsPanel from "./components/DocumentsPanel";
import ChatPanel from "./components/ChatPanel";

export default function Home() {
  const [activeTab, setActiveTab] = useState("upload");

  return (
    <main className="flex h-screen bg-slate-950">

      <Sidebar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
      />

      <div className="flex-1 overflow-auto">

        {activeTab === "upload" && (
          <UploadPanel />
        )}

        {activeTab === "documents" && (
          <DocumentsPanel />
        )}

        {activeTab === "chat" && (
          <ChatPanel />
        )}

      </div>

    </main>
  );
}