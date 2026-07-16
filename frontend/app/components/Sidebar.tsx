/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Menu, Upload, FileText, MessageSquare } from "lucide-react";
import { useState } from "react";

export default function Sidebar({
  activeTab,
  setActiveTab,
}: any) {

  const [collapsed, setCollapsed] =
    useState(false);

  return (
    <div
      className={`bg-slate-900 border-r border-slate-800 transition-all duration-300 ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      <div className="p-4">

        <button
          onClick={() =>
            setCollapsed(!collapsed)
          }
        >
          <Menu className="text-white" />
        </button>

      </div>

      <nav className="mt-8 flex flex-col gap-3 px-3">

        <button
          onClick={() =>
            setActiveTab("upload")
          }
          className={`flex items-center gap-3 p-3 rounded-xl ${
            activeTab === "upload"
              ? "bg-blue-600 text-white"
              : "text-slate-300"
          }`}
        >
          <Upload />
          {!collapsed && "Upload"}
        </button>

        <button
          onClick={() =>
            setActiveTab("documents")
          }
          className={`flex items-center gap-3 p-3 rounded-xl ${
            activeTab === "documents"
              ? "bg-blue-600 text-white"
              : "text-slate-300"
          }`}
        >
          <FileText />
          {!collapsed && "Documents"}
        </button>

        <button
          onClick={() =>
            setActiveTab("chat")
          }
          className={`flex items-center gap-3 p-3 rounded-xl ${
            activeTab === "chat"
              ? "bg-blue-600 text-white"
              : "text-slate-300"
          }`}
        >
          <MessageSquare />
          {!collapsed && "RAG Chat"}
        </button>

      </nav>
    </div>
  );
}