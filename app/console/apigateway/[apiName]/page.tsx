"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

interface APIResource {
  path: string;
  method: string;
  integration: string;
  apiKeyRequired: boolean;
}

const mockResources: Record<string, APIResource[]> = {
  "user-api": [
    { path: "/users", method: "GET", integration: "Lambda", apiKeyRequired: false },
    { path: "/users", method: "POST", integration: "Lambda", apiKeyRequired: false },
    { path: "/users/{id}", method: "GET", integration: "Lambda", apiKeyRequired: false },
    { path: "/users/{id}", method: "DELETE", integration: "Lambda", apiKeyRequired: true },
  ],
};

export default function APIGatewayPage() {
  const params = useParams();
  const apiName = params.apiName as string;
  const [resources, setResources] = useState<APIResource[]>(mockResources[apiName] || []);
  const [activeTab, setActiveTab] = useState<"resources" | "stages" | "settings">("resources");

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
              <Link href="/console/apigateway" className="text-gray-400 hover:text-white">API Gateway</Link>
              <span className="text-gray-400">/</span>
              <span className="text-white font-medium">{apiName}</span>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{apiName}</h1>
          <p className="text-gray-600">API Resources</p>
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex gap-6">
            <button onClick={() => setActiveTab("resources")} className={`pb-3 ${activeTab === "resources" ? "text-orange-600 border-b-2 border-orange-600 font-medium" : "text-gray-600 hover:text-gray-900"}`}>Resources</button>
            <button onClick={() => setActiveTab("stages")} className={`pb-3 ${activeTab === "stages" ? "text-orange-600 border-b-2 border-orange-600 font-medium" : "text-gray-600 hover:text-gray-900"}`}>Stages</button>
            <button onClick={() => setActiveTab("settings")} className={`pb-3 ${activeTab === "settings" ? "text-orange-600 border-b-2 border-orange-600 font-medium" : "text-gray-600 hover:text-gray-900"}`}>Settings</button>
          </nav>
        </div>

        {activeTab === "resources" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200 flex items-center justify-between">
              <h2 className="text-lg font-semibold text-gray-900">Resources</h2>
              <button className="px-3 py-1.5 bg-orange-600 hover:bg-orange-700 text-white rounded-lg text-sm font-medium">
                Create Resource
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Path</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Method</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Integration</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">API Key</th>
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {resources.map((resource, idx) => (
                    <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="py-3 px-4 text-gray-700 font-mono text-sm">{resource.path}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs font-semibold ${
                          resource.method === "GET" ? "bg-blue-100 text-blue-700" :
                          resource.method === "POST" ? "bg-green-100 text-green-700" :
                          resource.method === "DELETE" ? "bg-red-100 text-red-700" :
                          "bg-gray-100 text-gray-700"
                        }`}>
                          {resource.method}
                        </span>
                      </td>
                      <td className="py-3 px-4 text-gray-700">{resource.integration}</td>
                      <td className="py-3 px-4">
                        <span className={`px-2 py-1 rounded text-xs font-medium ${
                          resource.apiKeyRequired ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                        }`}>
                          {resource.apiKeyRequired ? "Required" : "Optional"}
                        </span>
                      </td>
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
        )}

        {activeTab === "stages" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Stages</h2>
            </div>
            <div className="p-4">
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">prod</p>
                    <p className="text-sm text-gray-600">Production stage</p>
                  </div>
                  <button className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">
                    View Details
                  </button>
                </div>
                <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div>
                    <p className="font-medium text-gray-900">dev</p>
                    <p className="text-sm text-gray-600">Development stage</p>
                  </div>
                  <button className="px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium">
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}