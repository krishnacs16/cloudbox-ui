"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

interface LogEvent {
  timestamp: string;
  message: string;
  level: "INFO" | "ERROR" | "WARN" | "DEBUG";
}

const mockLogs: Record<string, LogEvent[]> = {
  "process-orders": [
    { timestamp: "2026-06-27 10:30:45", message: "Function started", level: "INFO" },
    { timestamp: "2026-06-27 10:30:46", message: "Processing order #12345", level: "INFO" },
    { timestamp: "2026-06-27 10:30:47", message: "Payment processed successfully", level: "INFO" },
    { timestamp: "2026-06-27 10:30:48", message: "Order completed", level: "INFO" },
  ],
  "send-notifications": [
    { timestamp: "2026-06-27 09:15:20", message: "Function started", level: "INFO" },
    { timestamp: "2026-06-27 09:15:21", message: "Sending email to user@example.com", level: "INFO" },
    { timestamp: "2026-06-27 09:15:22", message: "Email sent successfully", level: "INFO" },
  ],
};

export default function LambdaFunctionPage() {
  const params = useParams();
  const functionName = params.functionName as string;
  const [logs, setLogs] = useState<LogEvent[]>(mockLogs[functionName] || []);
  const [activeTab, setActiveTab] = useState<"code" | "logs" | "config">("logs");

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-gray-900 text-white sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3">
          <div className="flex items-center gap-4">
            <Link href="/console" className="text-2xl font-bold hover:text-orange-400">CloudBox</Link>
            <span className="text-gray-400">|</span>
            <nav className="flex gap-4 text-sm">
              <Link href="/console" className="text-gray-400 hover:text-white">Console Home</Link>
              <span className="text-gray-400">/</span>
              <Link href="/console/lambda" className="text-gray-400 hover:text-white">Lambda</Link>
              <span className="text-gray-400">/</span>
              <span className="text-white font-medium">{functionName}</span>
            </nav>
          </div>
        </div>
      </header>

      {/* Lambda Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex gap-6 text-sm">
            <button onClick={() => setActiveTab("code")} className={`pb-2 ${activeTab === "code" ? "text-orange-600 border-b-2 border-orange-600 font-medium" : "text-gray-600 hover:text-gray-900"}`}>Code</button>
            <button onClick={() => setActiveTab("logs")} className={`pb-2 ${activeTab === "logs" ? "text-orange-600 border-b-2 border-orange-600 font-medium" : "text-gray-600 hover:text-gray-900"}`}>Logs</button>
            <button onClick={() => setActiveTab("config")} className={`pb-2 ${activeTab === "config" ? "text-orange-600 border-b-2 border-orange-600 font-medium" : "text-gray-600 hover:text-gray-900"}`}>Configuration</button>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{functionName}</h1>
          <p className="text-gray-600">Function details</p>
        </div>

        {activeTab === "logs" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Log Events</h2>
              <button className="px-3 py-1.5 bg-gray-100 hover:bg-gray-200 text-gray-700 rounded-lg text-sm font-medium">
                Refresh
              </button>
            </div>
            <div className="p-4 bg-gray-900 rounded-lg font-mono text-sm">
              {logs.map((log, idx) => (
                <div key={idx} className="mb-2">
                  <span className="text-gray-500">[{log.timestamp}]</span>{" "}
                  <span className={
                    log.level === "ERROR" ? "text-red-400" :
                    log.level === "WARN" ? "text-yellow-400" :
                    log.level === "DEBUG" ? "text-purple-400" : "text-green-400"
                  }>{log.level}</span>{" "}
                  <span className="text-gray-300">{log.message}</span>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "code" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Function Code</h2>
            </div>
            <div className="p-4 bg-gray-900 rounded-lg font-mono text-sm text-gray-300">
              <pre>{`exports.handler = async (event) => {
  console.log('Function started');
  
  // Your code here
  const response = {
    statusCode: 200,
    body: JSON.stringify({
      message: 'Success!',
    }),
  };
  
  return response;
};`}</pre>
            </div>
          </div>
        )}

        {activeTab === "config" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Configuration</h2>
            </div>
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Runtime</label>
                  <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-900">Node.js 20.x</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Memory</label>
                  <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-900">256 MB</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Timeout</label>
                  <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-900">30 seconds</div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Region</label>
                  <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-900">us-east-1</div>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}