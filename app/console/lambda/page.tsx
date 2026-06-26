"use client";

import Link from "next/link";
import { useState } from "react";

interface LambdaFunction {
  name: string;
  runtime: string;
  memory: string;
  timeout: string;
  state: "Active" | "Inactive";
  lastModified: string;
}

const initialFunctions: LambdaFunction[] = [
  { name: "process-orders", runtime: "Node.js 20.x", memory: "256 MB", timeout: "30 sec", state: "Active", lastModified: "2026-06-15" },
  { name: "send-notifications", runtime: "Python 3.12", memory: "128 MB", timeout: "60 sec", state: "Inactive", lastModified: "2026-06-10" },
  { name: "image-resizer", runtime: "Node.js 18.x", memory: "512 MB", timeout: "120 sec", state: "Active", lastModified: "2026-06-20" },
  { name: "data-processor", runtime: "Java 21", memory: "1024 MB", timeout: "300 sec", state: "Active", lastModified: "2026-06-25" },
];

export default function LambdaPage() {
  const [functions, setFunctions] = useState<LambdaFunction[]>(initialFunctions);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newFunctionName, setNewFunctionName] = useState("");

  const createFunction = () => {
    if (newFunctionName.trim()) {
      const newFunc: LambdaFunction = {
        name: newFunctionName,
        runtime: "Node.js 20.x",
        memory: "128 MB",
        timeout: "3 sec",
        state: "Inactive",
        lastModified: new Date().toISOString().split("T")[0],
      };
      setFunctions([...functions, newFunc]);
      setNewFunctionName("");
      setShowCreateModal(false);
    }
  };

  const toggleFunction = (functionName: string) => {
    setFunctions(functions.map(fn =>
      fn.name === functionName
        ? { ...fn, state: fn.state === "Active" ? "Inactive" : "Active" }
        : fn
    ));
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
              <span className="text-white font-medium">Lambda</span>
            </nav>
          </div>
        </div>
      </header>

      {/* Lambda Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex gap-6 text-sm">
            <span className="text-orange-600 font-medium border-b-2 border-orange-600 pb-2">Functions</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Layers</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Event Source Mappings</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">AWS Lambda</h1>
            <p className="text-gray-600">Serverless compute service</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Create Function
          </button>
        </div>

        {/* Functions List */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Functions</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Function Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Runtime</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Memory</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Timeout</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">State</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Last Modified</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {functions.map((fn) => (
                  <tr key={fn.name} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <Link href={`/console/lambda/${fn.name}`} className="text-orange-600 hover:underline font-medium">
                        {fn.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{fn.runtime}</td>
                    <td className="py-3 px-4 text-gray-700">{fn.memory}</td>
                    <td className="py-3 px-4 text-gray-700">{fn.timeout}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        fn.state === "Active" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                      }`}>
                        {fn.state}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{fn.lastModified}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => toggleFunction(fn.name)}
                        className="text-blue-600 hover:text-blue-800 text-sm font-medium mr-3"
                      >
                        {fn.state === "Active" ? "Disable" : "Enable"}
                      </button>
                      <Link href={`/console/lambda/${fn.name}/logs`} className="text-purple-600 hover:text-purple-800 text-sm font-medium">
                        View Logs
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
          <h3 className="text-sm font-semibold text-blue-900 mb-2">About AWS Lambda</h3>
          <p className="text-sm text-blue-800">
            AWS Lambda is a serverless compute service that lets you run code without provisioning or managing servers. 
            You pay only for the compute time you consume - there is no charge when your code is not running.
          </p>
        </div>
      </main>

      {/* Create Function Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create Function</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Function Name</label>
              <input
                type="text"
                value={newFunctionName}
                onChange={(e) => setNewFunctionName(e.target.value)}
                placeholder="my-function"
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
                onClick={createFunction}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg"
              >
                Create Function
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}