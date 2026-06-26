"use client";

import Link from "next/link";
import { useState } from "react";

interface Instance {
  id: string;
  name: string;
  type: string;
  state: "running" | "stopped" | "pending" | "stopping";
  publicIP: string;
  privateIP: string;
  launchTime: string;
}

const initialInstances: Instance[] = [
  { id: "i-0abc123def456", name: "web-server-1", type: "t3.medium", state: "running", publicIP: "54.123.45.67", privateIP: "10.0.1.15", launchTime: "2026-06-01 10:30:00" },
  { id: "i-0def789abc123", name: "app-server-1", type: "t3.large", state: "running", publicIP: "54.123.45.68", privateIP: "10.0.1.20", launchTime: "2026-06-05 14:20:00" },
  { id: "i-0ghi456def789", name: "db-server-1", type: "t3.xlarge", state: "stopped", publicIP: "-", privateIP: "10.0.2.10", launchTime: "2026-06-10 09:15:00" },
  { id: "i-0jkl789ghi456", name: "worker-1", type: "t3.small", state: "running", publicIP: "54.123.45.70", privateIP: "10.0.1.25", launchTime: "2026-06-15 16:45:00" },
];

export default function EC2Page() {
  const [instances, setInstances] = useState<Instance[]>(initialInstances);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newInstanceName, setNewInstanceName] = useState("");

  const launchInstance = () => {
    if (newInstanceName.trim()) {
      const newInstance: Instance = {
        id: `i-0${Math.random().toString(36).substring(2, 12)}`,
        name: newInstanceName,
        type: "t3.micro",
        state: "pending",
        publicIP: "pending",
        privateIP: "10.0.1." + Math.floor(Math.random() * 255),
        launchTime: new Date().toISOString().replace("T", " ").substring(0, 19),
      };
      setTimeout(() => {
        setInstances(prev => prev.map(inst => 
          inst.id === newInstance.id ? { ...inst, state: "running" as const, publicIP: `54.123.45.${Math.floor(Math.random() * 255)}` } : inst
        ));
      }, 3000);
      setInstances([...instances, newInstance]);
      setNewInstanceName("");
      setShowCreateModal(false);
    }
  };

  const toggleInstance = (instanceId: string) => {
    setInstances(instances.map(inst =>
      inst.id === instanceId
        ? { ...inst, state: inst.state === "running" ? "stopping" as const : "pending" as const }
        : inst
    ));
    setTimeout(() => {
      setInstances(prev => prev.map(inst =>
        inst.id === instanceId
          ? { ...inst, state: inst.state === "stopping" ? "stopped" as const : "running" as const, publicIP: inst.state === "stopping" ? "-" : `54.123.45.${Math.floor(Math.random() * 255)}` }
          : inst
      ));
    }, 2000);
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
              <span className="text-white font-medium">EC2</span>
            </nav>
          </div>
        </div>
      </header>

      {/* EC2 Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex gap-6 text-sm">
            <span className="text-orange-600 font-medium border-b-2 border-orange-600 pb-2">Instances</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Volumes</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Snapshots</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">AMIs</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Amazon EC2</h1>
            <p className="text-gray-600">Virtual servers in the cloud</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Launch Instance
          </button>
        </div>

        {/* Instances Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Instances</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Instance ID</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">State</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Public IP</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Private IP</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Launch Time</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {instances.map((inst) => (
                  <tr key={inst.id} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <Link href={`/console/ec2/${inst.id}`} className="text-orange-600 hover:underline font-medium">
                        {inst.id}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{inst.name}</td>
                    <td className="py-3 px-4 text-gray-700">{inst.type}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        inst.state === "running" ? "bg-green-100 text-green-700" :
                        inst.state === "stopped" ? "bg-gray-100 text-gray-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {inst.state}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-700 font-mono text-sm">{inst.publicIP}</td>
                    <td className="py-3 px-4 text-gray-700 font-mono text-sm">{inst.privateIP}</td>
                    <td className="py-3 px-4 text-gray-700">{inst.launchTime}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => toggleInstance(inst.id)}
                        className={`text-sm font-medium mr-3 ${
                          inst.state === "running" ? "text-red-600 hover:text-red-800" : "text-green-600 hover:text-green-800"
                        }`}
                      >
                        {inst.state === "running" ? "Stop" : "Start"}
                      </button>
                      <Link href={`/console/ec2/${inst.id}/terminal`} className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                        Connect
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
          <h3 className="text-sm font-semibold text-blue-900 mb-2">About Amazon EC2</h3>
          <p className="text-sm text-blue-800">
            Amazon Elastic Compute Cloud (EC2) provides scalable computing capacity in the AWS cloud. Launch virtual 
            servers, configure security and networking, and manage storage.
          </p>
        </div>
      </main>

      {/* Launch Instance Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Launch Instance</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Instance Name</label>
              <input
                type="text"
                value={newInstanceName}
                onChange={(e) => setNewInstanceName(e.target.value)}
                placeholder="my-instance"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Instance Type</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option>t3.micro (2 vCPU, 1 GiB)</option>
                <option>t3.small (2 vCPU, 2 GiB)</option>
                <option>t3.medium (2 vCPU, 4 GiB)</option>
                <option>t3.large (2 vCPU, 8 GiB)</option>
                <option>t3.xlarge (4 vCPU, 16 GiB)</option>
              </select>
            </div>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={launchInstance}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg"
              >
                Launch
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}