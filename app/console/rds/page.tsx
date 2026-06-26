"use client";

import Link from "next/link";
import { useState } from "react";

interface Database {
  identifier: string;
  engine: string;
  status: "available" | "creating" | "stopped";
  instance: string;
  storage: string;
  endpoint: string;
}

const initialDatabases: Database[] = [
  { identifier: "production-db", engine: "PostgreSQL 15.4", status: "available", instance: "db.t3.medium", storage: "100 GB", endpoint: "production-db.abc123.us-east-1.rds.amazonaws.com:5432" },
  { identifier: "analytics-db", engine: "MySQL 8.0", status: "available", instance: "db.t3.large", storage: "200 GB", endpoint: "analytics-db.def456.us-east-1.rds.amazonaws.com:3306" },
  { identifier: "dev-db", engine: "PostgreSQL 15.4", status: "stopped", instance: "db.t3.small", storage: "50 GB", endpoint: "dev-db.ghi789.us-east-1.rds.amazonaws.com:5432" },
];

export default function RDSPage() {
  const [databases, setDatabases] = useState<Database[]>(initialDatabases);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newDbIdentifier, setNewDbIdentifier] = useState("");

  const createDatabase = () => {
    if (newDbIdentifier.trim()) {
      const newDb: Database = {
        identifier: newDbIdentifier,
        engine: "PostgreSQL 15.4",
        status: "creating",
        instance: "db.t3.micro",
        storage: "20 GB",
        endpoint: `${newDbIdentifier}.xyz${Math.floor(Math.random() * 1000)}.us-east-1.rds.amazonaws.com:5432`,
      };
      setDatabases([...databases, newDb]);
      setTimeout(() => {
        setDatabases(prev => prev.map(db =>
          db.identifier === newDbIdentifier ? { ...db, status: "available" as const } : db
        ));
      }, 3000);
      setNewDbIdentifier("");
      setShowCreateModal(false);
    }
  };

  const toggleDatabase = (dbIdentifier: string) => {
    setDatabases(databases.map(db =>
      db.identifier === dbIdentifier
        ? { ...db, status: db.status === "available" ? "stopped" as const : "available" as const }
        : db
    ));
  };

  const deleteDatabase = (dbIdentifier: string) => {
    setDatabases(databases.filter(db => db.identifier !== dbIdentifier));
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
              <span className="text-white font-medium">RDS</span>
            </nav>
          </div>
        </div>
      </header>

      {/* RDS Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex gap-6 text-sm">
            <span className="text-orange-600 font-medium border-b-2 border-orange-600 pb-2">Databases</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Subnet Groups</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Parameter Groups</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Security Groups</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Amazon RDS</h1>
            <p className="text-gray-600">Managed relational database service</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Create Database
          </button>
        </div>

        {/* Databases Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Databases</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Database Identifier</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Engine</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Status</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Instance</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Storage</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Endpoint</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {databases.map((db) => (
                  <tr key={db.identifier} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <Link href={`/console/rds/${db.identifier}`} className="text-orange-600 hover:underline font-medium">
                        {db.identifier}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{db.engine}</td>
                    <td className="py-3 px-4">
                      <span className={`px-2 py-1 rounded text-xs font-medium ${
                        db.status === "available" ? "bg-green-100 text-green-700" :
                        db.status === "stopped" ? "bg-gray-100 text-gray-700" :
                        "bg-yellow-100 text-yellow-700"
                      }`}>
                        {db.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{db.instance}</td>
                    <td className="py-3 px-4 text-gray-700">{db.storage}</td>
                    <td className="py-3 px-4 text-gray-500 text-sm font-mono">{db.endpoint}</td>
                    <td className="py-3 px-4">
                      {db.status !== "creating" && (
                        <button
                          onClick={() => toggleDatabase(db.identifier)}
                          className={`text-sm font-medium mr-3 ${
                            db.status === "available" ? "text-red-600 hover:text-red-800" : "text-green-600 hover:text-green-800"
                          }`}
                        >
                          {db.status === "available" ? "Stop" : "Start"}
                        </button>
                      )}
                      <button
                        onClick={() => deleteDatabase(db.identifier)}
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
          <h3 className="text-sm font-semibold text-blue-900 mb-2">About Amazon RDS</h3>
          <p className="text-sm text-blue-800">
            Amazon Relational Database Service (RDS) makes it easy to set up, operate, and scale relational databases 
            in the cloud. Supports PostgreSQL, MySQL, MariaDB, Oracle, and SQL Server.
          </p>
        </div>
      </main>

      {/* Create Database Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create Database</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">DB Instance Identifier</label>
              <input
                type="text"
                value={newDbIdentifier}
                onChange={(e) => setNewDbIdentifier(e.target.value)}
                placeholder="my-database"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Engine</label>
              <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500">
                <option>PostgreSQL 15.4</option>
                <option>MySQL 8.0</option>
                <option>MariaDB 10.6</option>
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
                onClick={createDatabase}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg"
              >
                Create Database
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}