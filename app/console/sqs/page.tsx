"use client";

import Link from "next/link";
import { useState } from "react";

interface Queue {
  name: string;
  messages: number;
  type: "Standard" | "FIFO";
  arn: string;
  visibilityTimeout: string;
}

const initialQueues: Queue[] = [
  { name: "order-processing-queue", messages: 1247, type: "Standard", arn: "arn:aws:sqs:us-east-1:123456789:order-processing-queue", visibilityTimeout: "30 sec" },
  { name: "notification-queue", messages: 89, type: "Standard", arn: "arn:aws:sqs:us-east-1:123456789:notification-queue", visibilityTimeout: "60 sec" },
  { name: "analytics-queue.fifo", messages: 456, type: "FIFO", arn: "arn:aws:sqs:us-east-1:123456789:analytics-queue.fifo", visibilityTimeout: "120 sec" },
];

export default function SQSPage() {
  const [queues, setQueues] = useState<Queue[]>(initialQueues);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newQueueName, setNewQueueName] = useState("");
  const [isFIFO, setIsFIFO] = useState(false);

  const createQueue = () => {
    if (newQueueName.trim()) {
      const name = isFIFO ? `${newQueueName}.fifo` : newQueueName;
      const newQueue: Queue = {
        name,
        messages: 0,
        type: isFIFO ? "FIFO" : "Standard",
        arn: `arn:aws:sqs:us-east-1:123456789:${name}`,
        visibilityTimeout: "30 sec",
      };
      setQueues([...queues, newQueue]);
      setNewQueueName("");
      setIsFIFO(false);
      setShowCreateModal(false);
    }
  };

  const deleteQueue = (queueName: string) => {
    setQueues(queues.filter(q => q.name !== queueName));
  };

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
              <span className="text-white font-medium">SQS</span>
            </nav>
          </div>
        </div>
      </header>

      {/* SQS Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex gap-6 text-sm">
            <span className="text-orange-600 font-medium border-b-2 border-orange-600 pb-2">Queues</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Dead-Letter Queues</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Amazon SQS</h1>
            <p className="text-gray-600">Managed message queuing service</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Create Queue
          </button>
        </div>

        {/* Queues Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Queues</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Queue Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Messages</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Visibility Timeout</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">ARN</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {queues.map((queue) => (
                  <tr key={queue.name} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <Link href={`/console/sqs/${queue.name}`} className="text-orange-600 hover:underline font-medium">
                        {queue.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{queue.messages.toLocaleString()}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        queue.type === "FIFO" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"
                      }`}>
                        {queue.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{queue.visibilityTimeout}</td>
                    <td className="py-3 px-4 text-gray-500 text-sm font-mono">{queue.arn}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => deleteQueue(queue.name)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium mr-3"
                      >
                        Delete
                      </button>
                      <Link href={`/console/sqs/${queue.name}/messages`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        View Messages
                      </Link>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">About Amazon SQS</h3>
          <p className="text-sm text-blue-800">
            Amazon Simple Queue Service (SQS) is a fully managed message queuing service that enables you to decouple 
            and scale microservices, distributed systems, and serverless applications.
          </p>
        </div>
      </main>

      {/* Create Queue Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create Queue</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Queue Name</label>
              <input
                type="text"
                value={newQueueName}
                onChange={(e) => setNewQueueName(e.target.value)}
                placeholder="my-queue"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="mb-4">
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={isFIFO}
                  onChange={(e) => setIsFIFO(e.target.checked)}
                  className="w-4 h-4"
                />
                <span className="text-sm text-gray-700">FIFO Queue</span>
              </label>
            </div>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={createQueue}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg"
              >
                Create Queue
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}