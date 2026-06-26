"use client";

import Link from "next/link";
import { useState } from "react";

interface API {
  name: string;
  endpoint: string;
  stage: string;
  status: "Deployed" | "Not Deployed";
  lastModified: string;
}

const initialAPIs: API[] = [
  { name: "user-api", endpoint: "https://api.cloudbox.local/user", stage: "prod", status: "Deployed", lastModified: "2026-06-20" },
  { name: "order-api", endpoint: "https://api.cloudbox.local/order", stage: "prod", status: "Deployed", lastModified: "2026-06-22" },
  { name: "payment-api", endpoint: "https://api.cloudbox.local/payment", stage: "dev", status: "Not Deployed", lastModified: "2026-06-25" },
];

export default function APIGatewayPage() {
  const [apis, setApis] = useState<API[]>(initialAPIs);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newAPIName, setNewAPIName] = useState("");

  const createAPI = () => {
    if (newAPIName.trim()) {
      const newAPI: API = {
        name: newAPIName,
        endpoint: `https://api.cloudbox.local/${newAPIName}`,
        stage: "dev",
        status: "Not Deployed",
        lastModified: new Date().toISOString().split("T")[0],
      };
      setApis([...apis, newAPI]);
      setNewAPIName("");
      setShowCreateModal(false);
    }
  };

  const deleteAPI = (apiName: string) => {
    setApis(apis.filter(api => api.name !== apiName));
  };

  const deployAPI = (apiName: string) => {
    setApis(apis.map(api =>
      api.name === apiName
        ? { ...api, status: "Deployed" as const, stage: "prod" }
        : api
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
              <span className="text-white font-medium">API Gateway</span>
            </nav>
          </div>
        </div>
      </header>

      {/* API Gateway Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex gap-6 text-sm">
            <span className="text-orange-600 font-medium border-b-2 border-orange-600 pb-2">APIs</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Usage Plans</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Client Certificates</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Amazon API Gateway</h1>
            <p className="text-gray-600">Create, deploy, and manage APIs</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Create API
          </button>
        </div>

        {/* APIs Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">APIs</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">API Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Endpoint</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Stage</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Last Modified</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {apis.map((api) => (
                  <tr key={api.name} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <Link href={`/console/apigateway/${api.name}`} className="text-orange-600 hover:underline font-medium">
                        {api.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-500 text-sm font-mono">{api.endpoint}</td>
                    <td className="py-3 px-4">
                      <span className="px-2 py-1 rounded text-xs font-medium bg-blue-100 text-blue-700">
                        {api.stage}
                      </span>
                    </td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        api.status === "Deployed" ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                      }`}>
                        {api.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{api.lastModified}</td>
                    <td className="py-3 px-4">
                      {api.status === "Not Deployed" && (
                        <button
                          onClick={() => deployAPI(api.name)}
                          className="text-green-600 hover:text-green-800 text-sm font-medium mr-3"
                        >
                          Deploy
                        </button>
                      )}
                      <button
                        onClick={() => deleteAPI(api.name)}
                        className="text-red-600 hover:text-red-800 text-sm font-medium"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">About API Gateway</h3>
          <p className="text-sm text-blue-800">
            Amazon API Gateway is a fully managed service that makes it easy for developers to create, publish, maintain, 
            monitor, and secure APIs at any scale.
          </p>
        </div>
      </main>

      {/* Create API Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create API</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">API Name</label>
              <input
                type="text"
                value={newAPIName}
                onChange={(e) => setNewAPIName(e.target.value)}
                placeholder="my-api"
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
                onClick={createAPI}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg"
              >
                Create API
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}