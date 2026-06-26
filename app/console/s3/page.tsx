"use client";

import Link from "next/link";
import { useState } from "react";

interface S3Bucket {
  name: string;
  objects: number;
  size: string;
  region: string;
  created: string;
}

const initialBuckets: S3Bucket[] = [
  { name: "cloudbox-assets", objects: 1247, size: "2.4 GB", region: "us-east-1", created: "2026-01-15" },
  { name: "cloudbox-logs", objects: 8532, size: "156 MB", region: "us-east-1", created: "2026-02-20" },
  { name: "cloudbox-backups", objects: 89, size: "12.8 GB", region: "us-east-1", created: "2026-03-10" },
  { name: "cloudbox-uploads", objects: 456, size: "1.2 GB", region: "us-east-1", created: "2026-04-05" },
];

export default function S3Page() {
  const [buckets, setBuckets] = useState<S3Bucket[]>(initialBuckets);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newBucketName, setNewBucketName] = useState("");

  const createBucket = () => {
    if (newBucketName.trim()) {
      const newBucket: S3Bucket = {
        name: newBucketName.toLowerCase().replace(/\s+/g, "-"),
        objects: 0,
        size: "0 Bytes",
        region: "us-east-1",
        created: new Date().toISOString().split("T")[0],
      };
      setBuckets([...buckets, newBucket]);
      setNewBucketName("");
      setShowCreateModal(false);
    }
  };

  const deleteBucket = (bucketName: string) => {
    setBuckets(buckets.filter(b => b.name !== bucketName));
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
              <span className="text-white font-medium">S3</span>
            </nav>
          </div>
        </div>
      </header>

      {/* S3 Navigation */}
      <nav className="bg-white border-b shadow-sm">
        <div className="container mx-auto px-4 py-2">
          <div className="flex gap-6 text-sm">
            <span className="text-orange-600 font-medium border-b-2 border-orange-600 pb-2">Buckets</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Access Points</span>
            <span className="text-gray-600 hover:text-gray-900 cursor-pointer">Directory Buckets</span>
          </div>
        </div>
      </nav>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">Amazon S3</h1>
            <p className="text-gray-600">Manage your cloud storage buckets</p>
          </div>
          <button
            onClick={() => setShowCreateModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Create Bucket
          </button>
        </div>

        {/* Buckets Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="p-4 border-b border-gray-200">
            <h2 className="text-lg font-semibold text-gray-900">Buckets</h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Bucket Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Objects</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Size</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Region</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Created</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                {buckets.map((bucket) => (
                  <tr key={bucket.name} className="border-t border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      <Link href={`/console/s3/${bucket.name}`} className="text-orange-600 hover:underline font-medium">
                        {bucket.name}
                      </Link>
                    </td>
                    <td className="py-3 px-4 text-gray-700">{bucket.objects.toLocaleString()}</td>
                    <td className="py-3 px-4 text-gray-700">{bucket.size}</td>
                    <td className="py-3 px-4 text-gray-700">{bucket.region}</td>
                    <td className="py-3 px-4 text-gray-700">{bucket.created}</td>
                    <td className="py-3 px-4">
                      <button
                        onClick={() => deleteBucket(bucket.name)}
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
          {buckets.length === 0 && (
            <div className="p-8 text-center text-gray-500">
              No buckets found. Create your first bucket to get started.
            </div>
          )}
        </div>

        {/* Info Section */}
        <div className="mt-8 bg-blue-50 border border-blue-200 rounded-lg p-4">
          <h3 className="text-sm font-semibold text-blue-900 mb-2">About Amazon S3</h3>
          <p className="text-sm text-blue-800">
            Amazon Simple Storage Service (Amazon S3) is an object storage service offering industry-leading scalability, 
            data availability, security, and performance. Store and protect any amount of data for virtually any use case.
          </p>
        </div>
      </main>

      {/* Create Bucket Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Create Bucket</h2>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">Bucket Name</label>
              <input
                type="text"
                value={newBucketName}
                onChange={(e) => setNewBucketName(e.target.value)}
                placeholder="my-bucket-name"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500"
              />
              <p className="text-xs text-gray-500 mt-1">Bucket names must be unique across all S3</p>
            </div>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowCreateModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button
                onClick={createBucket}
                className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg"
              >
                Create Bucket
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}