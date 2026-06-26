"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

interface Item {
  id: string;
  key: string;
  value: string;
  created: string;
}

const mockItems: Record<string, Item[]> = {
  "Users": [
    { id: "1", key: "userId", value: "user123", created: "2026-06-20" },
    { id: "2", key: "email", value: "john@example.com", created: "2026-06-20" },
    { id: "3", key: "name", value: "John Doe", created: "2026-06-21" },
  ],
  "Orders": [
    { id: "1", key: "orderId", value: "ORD-001", created: "2026-06-25" },
    { id: "2", key: "status", value: "shipped", created: "2026-06-25" },
  ],
};

export default function DynamoDBTablePage() {
  const params = useParams();
  const tableName = params.tableName as string;
  const [items, setItems] = useState<Item[]>(mockItems[tableName] || []);
  const [showCreateModal, setShowCreateModal] = useState(false);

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
              <Link href="/console/dynamodb" className="text-gray-400 hover:text-white">DynamoDB</Link>
              <span className="text-gray-400">/</span>
              <span className="text-white font-medium">{tableName}</span>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{tableName}</h1>
            <p className="text-gray-600">Items</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Create Item
          </button>
        </div>

        {/* Items Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Key</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Value</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Created</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items.map((item) => (
                  <tr key={item.id} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4 text-gray-700">{item.id}</td>
                    <td className="py-3 px-4 text-gray-700 font-medium">{item.key}</td>
                    <td className="py-3 px-4 text-gray-700">{item.value}</td>
                    <td className="py-3 px-4 text-gray-700">{item.created}</td>
                    <td className="py-3 px-4">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium mr-3">Edit</button>
                      <button className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Create Item Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create Item</h2>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Partition Key</label>
                <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="userId" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Sort Key (optional)</label>
                <input type="text" className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="timestamp" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Value</label>
                <textarea className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500" rows={4} placeholder='{"name": "John"}' />
              </div>
            </div>
            <div className="flex gap-3 justify-end mt-6">
              <button onClick={() => setShowCreateModal(false)} className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg">Cancel</button>
              <button className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg">Create Item</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}