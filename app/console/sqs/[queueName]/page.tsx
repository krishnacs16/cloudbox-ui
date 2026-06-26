"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

interface Message {
  id: string;
  body: string;
  received: string;
  attributes: Record<string, string>;
}

const mockMessages: Record<string, Message[]> = {
  "order-processing-queue": [
    { id: "1", body: '{"orderId": "ORD-001", "action": "process"}', received: "2026-06-27 10:30:00", attributes: { SenderId: "system" } },
    { id: "2", body: '{"orderId": "ORD-002", "action": "ship"}', received: "2026-06-27 10:29:00", attributes: { SenderId: "system" } },
  ],
};

export default function SQSQueuePage() {
  const params = useParams();
  const queueName = params.queueName as string;
  const [messages, setMessages] = useState<Message[]>(mockMessages[queueName] || []);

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
              <Link href="/console/sqs" className="text-gray-400 hover:text-white">SQS</Link>
              <span className="text-gray-400">/</span>
              <span className="text-white font-medium">{queueName}</span>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{queueName}</h1>
          <p className="text-gray-600">Messages</p>
        </div>

        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200 flex items-center justify-between">
            <h2 className="text-lg font-semibold text-gray-900">Messages ({messages.length})</h2>
            <button className="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-sm font-medium">
              Poll for Messages
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Message ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Body</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Received</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {messages.map((msg) => (
                  <tr key={msg.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-700 font-mono text-sm">{msg.id}</td>
                    <td className="py-3 px-4 text-gray-700 font-mono text-sm">{msg.body}</td>
                    <td className="py-3 px-4 text-gray-700">{msg.received}</td>
                    <td className="py-3 px-4">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium mr-3">View</button>
                      <button className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {messages.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No messages in queue
            </div>
          )}
        </div>
      </main>
    </div>
  );
}