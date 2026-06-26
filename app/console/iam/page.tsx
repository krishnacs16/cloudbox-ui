"use client";

import Link from "next/link";
import { useState } from "react";

interface User {
  name: string;
  arn: string;
  userId: string;
  created: string;
  consoleAccess: boolean;
}

interface Role {
  name: string;
  arn: string;
  trustedEntities: string[];
  created: string;
}

const initialUsers: User[] = [
  { name: "admin", arn: "arn:aws:iam::123456789:user/admin", userId: "AIDACKCEVSQ6C2EXAMPLE", created: "2026-01-15", consoleAccess: true },
  { name: "developer", arn: "arn:aws:iam::123456789:user/developer", userId: "AIDACKCEVSQ6C3EXAMPLE", created: "2026-02-20", consoleAccess: true },
  { name: "deploy-bot", arn: "arn:aws:iam::123456789:user/deploy-bot", userId: "AIDACKCEVSQ6C4EXAMPLE", created: "2026-03-10", consoleAccess: false },
];

const initialRoles: Role[] = [
  { name: "LambdaExecutionRole", arn: "arn:aws:iam::123456789:role/LambdaExecutionRole", trustedEntities: ["lambda.amazonaws.com"], created: "2026-01-20" },
  { name: "EC2AdminRole", arn: "arn:aws:iam::123456789:role/EC2AdminRole", trustedEntities: ["ec2.amazonaws.com"], created: "2026-02-15" },
  { name: "S3ReadOnlyRole", arn: "arn:aws:iam::123456789:role/S3ReadOnlyRole", trustedEntities: ["ec2.amazonaws.com"], created: "2026-03-05" },
];

export default function IAMPage() {
  const [users, setUsers] = useState<User[]>(initialUsers);
  const [roles, setRoles] = useState<Role[]>(initialRoles);
  const [activeTab, setActiveTab] = useState<"users" | "roles">("users");
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newItemName, setNewItemName] = useState("");

  const createItem = () => {
    if (newItemName.trim()) {
      if (activeTab === "users") {
        const newUser: User = {
          name: newItemName,
          arn: `arn:aws:iam::123456789:user/${newItemName}`,
          userId: `AIDACKCEVSQ6C${Math.floor(Math.random() * 1000)}EXAMPLE`,
          created: new Date().toISOString().split("T")[0],
          consoleAccess: false,
        };
        setUsers([...users, newUser]);
      } else {
        const newRole: Role = {
          name: newItemName,
          arn: `arn:aws:iam::123456789:role/${newItemName}`,
          trustedEntities: ["lambda.amazonaws.com"],
          created: new Date().toISOString().split("T")[0],
        };
        setRoles([...roles, newRole]);
      }
      setNewItemName("");
      setShowCreateModal(false);
    }
  };

  const deleteItem = (name: string) => {
    if (activeTab === "users") {
      setUsers(users.filter(u => u.name !== name));
    } else {
      setRoles(roles.filter(r => r.name !== name));
    }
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
              <span className="text-white font-medium">IAM</span>
            </nav>
          </div>
        </div>
      </header>

      {/* IAM Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex gap-6 text-sm">
            <button
              onClick={() => setActiveTab("users")}
              className={`pb-2 ${activeTab === "users" ? "text-orange-600 border-b-2 border-orange-600 font-medium" : "text-gray-600 hover:text-gray-900"}`}
            >
              Users
            </button>
            <button
              onClick={() => setActiveTab("roles")}
              className={`pb-2 ${activeTab === "roles" ? "text-orange-600 border-b-2 border-orange-600 font-medium" : "text-gray-600 hover:text-gray-900"}`}
            >
              Roles
            </button>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Groups</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Policies</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">AWS IAM</h1>
            <p className="text-gray-600">Identity and Access Management</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            {activeTab === "users" ? "Add User" : "Create Role"}
          </button>
        </div>

        {/* Content */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">{activeTab === "users" ? "Users" : "Roles"}</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">ARN</th>
                  {activeTab === "users" ? (
                    <>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">User ID</th>
                      <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Console Access</th>
                    </>
                  ) : (
                    <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Trusted Entities</th>
                  )}
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Created</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {(activeTab === "users" ? users : roles).map((item: any) => (
                  <tr key={item.name} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <Link href={`/console/iam/${activeTab === "users" ? "user" : "role"}/${item.name}`} className="text-orange-600 hover:underline font-medium">
                        {item.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-500 text-sm font-mono">{item.arn}</td>
                    {activeTab === "users" ? (
                      <>
                        <td className="py-3 px-4 text-gray-700 font-mono text-sm">{item.userId}</td>
                        <td className="py-3 px-4">
                          <span className={`px-2 py-1 rounded text-xs font-medium ${
                            item.consoleAccess ? "bg-green-100 text-green-700" : "bg-gray-100 text-gray-700"
                          }`}>
                            {item.consoleAccess ? "Enabled" : "Disabled"}
                          </span>
                        </td>
                      </>
                    ) : (
                      <td className="py-3 px-4 text-gray-700 text-sm">
                        {item.trustedEntities.join(", ")}
                      </td>
                    )}
                    <td className="py-3 px-4 text-gray-700">{item.created}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => deleteItem(item.name)}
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
          <h3 className="text-sm font-semibold text-blue-900 mb-2">About IAM</h3>
          <p className="text-sm text-blue-800">
            AWS Identity and Access Management (IAM) enables you to manage access to AWS services and resources securely. 
            Create and manage users, groups, and roles.
          </p>
        </div>
      </main>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">
              {activeTab === "users" ? "Add User" : "Create Role"}
            </h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
              <input
                type="text"
                value={newItemName}
                onChange={(e) => setNewItemName(e.target.value)}
                placeholder={activeTab === "users" ? "username" : "role-name"}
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
                onClick={createItem}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg"
              >
                {activeTab === "users" ? "Add User" : "Create Role"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}