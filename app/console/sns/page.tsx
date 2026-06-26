"use client";

import Link from "next/link";
import { useState } from "react";

interface Topic {
  name: string;
  subscriptions: number;
  arn: string;
  type: "Standard" | "FIFO";
}

const initialTopics: Topic[] = [
  { name: "user-notifications", subscriptions: 15, arn: "arn:aws:sns:us-east-1:123456789:user-notifications", type: "Standard" },
  { name: "order-updates", subscriptions: 8, arn: "arn:aws:sns:us-east-1:123456789:order-updates", type: "Standard" },
  { name: "system-alerts.fifo", subscriptions: 3, arn: "arn:aws:sns:us-east-1:123456789:system-alerts.fifo", type: "FIFO" },
];

export default function SNSPage() {
  const [topics, setTopics] = useState<Topic[]>(initialTopics);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTopicName, setNewTopicName] = useState("");
  const [isFIFO, setIsFIFO] = useState(false);

  const createTopic = () => {
    if (newTopicName.trim()) {
      const name = isFIFO ? `${newTopicName}.fifo` : newTopicName;
      const newTopic: Topic = {
        name,
        subscriptions: 0,
        arn: `arn:aws:sns:us-east-1:123456789:${name}`,
        type: isFIFO ? "FIFO" : "Standard",
      };
      setTopics([...topics, newTopic]);
      setNewTopicName("");
      setIsFIFO(false);
      setShowCreateModal(false);
    }
  };

  const deleteTopic = (topicName: string) => {
    setTopics(topics.filter(t => t.name !== topicName));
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
              <span className="text-white font-medium">SNS</span>
            </nav>
          </div>
        </div>
      </header>

      {/* SNS Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex gap-6 text-sm">
            <span className="text-orange-600 font-medium border-b-2 border-orange-600 pb-2">Topics</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Subscriptions</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Amazon SNS</h1>
            <p className="text-gray-600">Pub/Sub messaging service</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Create Topic
          </button>
        </div>

        {/* Topics Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Topics</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Topic Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Subscriptions</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">ARN</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {topics.map((topic) => (
                  <tr key={topic.name} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <Link href={`/console/sns/${topic.name}`} className="text-orange-600 hover:underline font-medium">
                        {topic.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{topic.subscriptions}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        topic.type === "FIFO" ? "bg-purple-100 text-purple-700" : "bg-blue-100 text-blue-700"
                      }`}>
                        {topic.type}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-500 text-sm font-mono">{topic.arn}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => deleteTopic(topic.name)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium mr-3"
                      >
                        Delete
                      </button>
                      <Link href={`/console/sns/${topic.name}/subscriptions`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Manage Subscriptions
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
          <h3 className="text-sm font-semibold text-blue-900 mb-2">About Amazon SNS</h3>
          <p className="text-sm text-blue-800">
            Amazon Simple Notification Service (SNS) is a fully managed pub/sub messaging service. Use SNS to decouple 
            microservices, distributed systems, and serverless applications.
          </p>
        </div>
      </main>

      {/* Create Topic Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create Topic</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Topic Name</label>
              <input
                type="text"
                value={newTopicName}
                onChange={(e) => setNewTopicName(e.target.value)}
                placeholder="my-topic"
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
                <span className="text-sm text-gray-700">FIFO Topic</span>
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
                onClick={createTopic}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg"
              >
                Create Topic
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}