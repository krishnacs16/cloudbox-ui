"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

interface Subscription {
  id: string;
  protocol: "email" | "sms" | "https" | "lambda";
  endpoint: string;
  status: "confirmed" | "pending";
}

const mockSubscriptions: Record<string, Subscription[]> = {
  "user-notifications": [
    { id: "1", protocol: "email", endpoint: "user@example.com", status: "confirmed" },
    { id: "2", protocol: "https", endpoint: "https://api.example.com/webhook", status: "confirmed" },
  ],
  "order-updates": [
    { id: "1", protocol: "email", endpoint: "orders@example.com", status: "confirmed" },
  ],
};

export default function SNSTopicPage() {
  const params = useParams();
  const topicName = params.topicName as string;
  const [subscriptions, setSubscriptions] = useState<Subscription[]>(mockSubscriptions[topicName] || []);
  const [showSubscribeModal, setShowSubscribeModal] = useState(false);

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
              <Link href="/console/sns" className="text-gray-400 hover:text-white">SNS</Link>
              <span className="text-gray-400">/</span>
              <span className="text-white font-medium">{topicName}</span>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{topicName}</h1>
            <p className="text-gray-600">Subscriptions</p>
          </div>
          <button
            onClick={() => setShowSubscribeModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Create Subscription
          </button>
        </div>

        {/* Subscriptions Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Subscription ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Protocol</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Endpoint</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {subscriptions.map((sub) => (
                  <tr key={sub.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-700 font-mono text-sm">{sub.id}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                        {sub.protocol}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{sub.endpoint}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        sub.status === "confirmed" ? "bg-green-100 text-green-700" : "bg-yellow-100 text-yellow-700"
                      }`}>
                        {sub.status}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <button className="text-red-600 hover:text-red-800 text-sm font-medium">Unsubscribe</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {subscriptions.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No subscriptions found. Create your first subscription to get started.
            </div>
          )}
        </div>
      </main>

      {/* Create Subscription Modal */}
      {showSubscribeModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create Subscription</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Protocol</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option value="email">Email</option>
                  <option value="https">HTTPS</option>
                  <option value="lambda">AWS Lambda</option>
                  <option value="sms">SMS</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Endpoint</label>
                <input
                  type="text"
                  placeholder="user@example.com"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
                />
              </div>
            </div>
            <div className="flex gap-3 justify-end mt-6">
              <button onClick={() => setShowSubscribeModal(false)} className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Cancel</button>
              <button className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg">Create Subscription</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}