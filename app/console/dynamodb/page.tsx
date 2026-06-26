"use client";

import Link from "next/link";
import { useState } from "react";

interface Table {
  name: string;
  items: number;
  size: string;
  arn: string;
}

const initialTables: Table[] = [
  { name: "Users", items: 15234, size: "45.2 MB", arn: "arn:aws:dynamodb:us-east-1:123456789:table/Users" },
  { name: "Orders", items: 89456, size: "234.8 MB", arn: "arn:aws:dynamodb:us-east-1:123456789:table/Orders" },
  { name: "Products", items: 3421, size: "12.1 MB", arn: "arn:aws:dynamodb:us-east-1:123456789:table/Products" },
  { name: "Sessions", items: 45678, size: "89.3 MB", arn: "arn:aws:dynamodb:us-east-1:123456789:table/Sessions" },
];

export default function DynamoDBPage() {
  const [tables, setTables] = useState<Table[]>(initialTables);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newTableName, setNewTableName] = useState("");

  const createTable = () => {
    if (newTableName.trim()) {
      const newTable: Table = {
        name: newTableName,
        items: 0,
        size: "0 Bytes",
        arn: `arn:aws:dynamodb:us-east-1:123456789:table/${newTableName}`,
      };
      setTables([...tables, newTable]);
      setNewTableName("");
      setShowCreateModal(false);
    }
  };

  const deleteTable = (tableName: string) => {
    setTables(tables.filter(t => t.name !== tableName));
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
              <span className="text-white font-medium">DynamoDB</span>
            </nav>
          </div>
        </div>
      </header>

      {/* DynamoDB Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex gap-6 text-sm">
            <span className="text-orange-600 font-medium border-b-2 border-orange-600 pb-2">Tables</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Backups</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Global Tables</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Exports</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Amazon DynamoDB</h1>
            <p className="text-gray-600">Managed NoSQL database service</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Create Table
          </button>
        </div>

        {/* Tables List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Tables</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Table Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Items</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Size</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">ARN</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {tables.map((table) => (
                  <tr key={table.name} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <Link href={`/console/dynamodb/${table.name}`} className="text-orange-600 hover:underline font-medium">
                        {table.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{table.items.toLocaleString()}</td>
                    <td className="py-3 px-4 text-gray-700">{table.size}</td>
                    <td className="py-3 px-4 text-gray-500 text-sm font-mono">{table.arn}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => deleteTable(table.name)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium mr-3"
                      >
                        Delete
                      </button>
                      <Link href={`/console/dynamodb/${table.name}/items`} className="text-orange-600 hover:text-orange-800 text-sm font-medium">
                        View Items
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
          <h3 className="text-sm font-semibold text-blue-900 mb-2">About DynamoDB</h3>
          <p className="text-sm text-blue-800">
            Amazon DynamoDB is a fully managed, serverless NoSQL database service that supports key-value and document 
            data structures. It offers built-in security, backup and restore, and in-memory caching.
          </p>
        </div>
      </main>

      {/* Create Table Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create Table</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Table Name</label>
              <input
                type="text"
                value={newTableName}
                onChange={(e) => setNewTableName(e.target.value)}
                placeholder="MyTable"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={createTable}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg"
              >
                Create Table
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}