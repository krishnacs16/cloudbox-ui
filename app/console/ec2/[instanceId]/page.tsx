"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

interface EC2InstanceDetails {
  id: string;
  name: string;
  type: string;
  state: string;
  ami: string;
  keyPair: string;
  subnet: string;
  vpc: string;
  created: string;
}

const mockInstances: Record<string, EC2InstanceDetails> = {
  "i-0abc123def456": {
    id: "i-0abc123def456",
    name: "web-server-1",
    type: "t3.medium",
    state: "running",
    ami: "ami-0c55b159cbfafe1f0",
    keyPair: "cloudbox-key",
    subnet: "subnet-0abc123",
    vpc: "vpc-0abc123",
    created: "2026-06-01 10:30:00",
  },
};

export default function EC2InstancePage() {
  const params = useParams();
  const instanceId = params.instanceId as string;
  const instance = mockInstances[instanceId];
  const [activeTab, setActiveTab] = useState<"details" | "monitoring" | "network">("details");

  if (!instance) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-2">Instance Not Found</h1>
          <Link href="/console/ec2" className="text-orange-600 hover:underline">Back to Instances</Link>
        </div>
      </div>
    );
  }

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
              <Link href="/console/ec2" className="text-gray-400 hover:text-white">EC2</Link>
              <span className="text-gray-400">/</span>
              <span className="text-white font-medium">{instanceId}</span>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{instance.name}</h1>
          <p className="text-gray-600">{instanceId}</p>
        </div>

        {/* Tabs */}
        <div className="mb-6 border-b border-gray-200">
          <nav className="flex gap-6">
            <button onClick={() => setActiveTab("details")} className={`pb-3 ${activeTab === "details" ? "text-orange-600 border-b-2 border-orange-600 font-medium" : "text-gray-600 hover:text-gray-900"}`}>Details</button>
            <button onClick={() => setActiveTab("monitoring")} className={`pb-3 ${activeTab === "monitoring" ? "text-orange-600 border-b-2 border-orange-600 font-medium" : "text-gray-600 hover:text-gray-900"}`}>Monitoring</button>
            <button onClick={() => setActiveTab("network")} className={`pb-3 ${activeTab === "network" ? "text-orange-600 border-b-2 border-orange-600 font-medium" : "text-gray-600 hover:text-gray-900"}`}>Networking</button>
          </nav>
        </div>

        {activeTab === "details" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Instance Details</h2>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Instance Type</label>
                <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-900">{instance.type}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">State</label>
                <div className="px-3 py-2 bg-green-50 rounded-lg text-green-700 font-medium capitalize">{instance.state}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">AMI ID</label>
                <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-900 font-mono text-sm">{instance.ami}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Key Pair</label>
                <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-900">{instance.keyPair}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Created</label>
                <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-900">{instance.created}</div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "monitoring" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Monitoring</h2>
            </div>
            <div className="p-4">
              <div className="h-64 bg-gray-50 rounded-lg flex items-center justify-center">
                <div className="text-center text-gray-500">
                  <svg className="w-16 h-16 mx-auto mb-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                  </svg>
                  <p>CPU Utilization Graph</p>
                  <p className="text-sm mt-2">CloudWatch metrics would appear here</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {activeTab === "network" && (
          <div className="bg-white rounded-lg shadow-sm border border-gray-200">
            <div className="p-4 border-b border-gray-200">
              <h2 className="text-lg font-semibold text-gray-900">Networking</h2>
            </div>
            <div className="p-4 grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">VPC</label>
                <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-900 font-mono text-sm">{instance.vpc}</div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Subnet</label>
                <div className="px-3 py-2 bg-gray-50 rounded-lg text-gray-900 font-mono text-sm">{instance.subnet}</div>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  );
}