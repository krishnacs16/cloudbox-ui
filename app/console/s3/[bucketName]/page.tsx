"use client";

import Link from "next/link";
import { useState } from "react";
import { useParams } from "next/navigation";

interface S3Object {
  key: string;
  size: string;
  lastModified: string;
  type: "file" | "folder";
}

const mockObjects: Record<string, S3Object[]> = {
  "cloudbox-assets": [
    { key: "images/", size: "-", lastModified: "2026-06-15", type: "folder" },
    { key: "css/", size: "-", lastModified: "2026-06-16", type: "folder" },
    { key: "js/", size: "-", lastModified: "2026-06-17", type: "folder" },
    { key: "logo.png", size: "245 KB", lastModified: "2026-06-20", type: "file" },
    { key: "banner.jpg", size: "1.2 MB", lastModified: "2026-06-21", type: "file" },
  ],
  "cloudbox-logs": [
    { key: "2026/", size: "-", lastModified: "2026-06-01", type: "folder" },
    { key: "access.log", size: "45 MB", lastModified: "2026-06-27", type: "file" },
    { key: "error.log", size: "12 MB", lastModified: "2026-06-27", type: "file" },
  ],
};

export default function S3BucketPage() {
  const params = useParams();
  const bucketName = params.bucketName as string;
  const [objects, setObjects] = useState<S3Object[]>(mockObjects[bucketName] || []);
  const [showUploadModal, setShowUploadModal] = useState(false);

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
              <Link href="/console/s3" className="text-gray-400 hover:text-white">S3</Link>
              <span className="text-gray-400">/</span>
              <span className="text-white font-medium">{bucketName}</span>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{bucketName}</h1>
            <p className="text-gray-600">us-east-1</p>
          </div>
          <button
            onClick={() => setShowUploadModal(true)}
            className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg font-medium transition-colors"
          >
            Upload
          </button>
        </div>

        {/* Objects Table */}
        <div className="bg-white rounded-lg shadow-sm border border-gray-200">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b border-gray-200">
                <tr>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Name</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Size</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Last Modified</th>
                  <th className="text-left py-3 px-4 text-sm font-medium text-gray-600">Actions</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="py-3 px-4">
                    <Link href="/console/s3" className="text-orange-600 hover:underline font-medium flex items-center gap-2">
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
                      </svg>
                      ..
                    </Link>
                  </td>
                  <td className="py-3 px-4 text-gray-500">-</td>
                  <td className="py-3 px-4 text-gray-500">-</td>
                  <td className="py-3 px-4 text-gray-500">-</td>
                </tr>
                {objects.map((obj, idx) => (
                  <tr key={idx} className="border-b border-gray-200 hover:bg-gray-50">
                    <td className="py-3 px-4">
                      {obj.type === "folder" ? (
                        <span className="text-orange-600 font-medium flex items-center gap-2">
                          <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M2 6a2 2 0 012-2h4l2 2h4a2 2 0 012 2v1H8a3 3 0 00-3 3v1.5a1.5 1.5 0 01-3 0V6z" clipRule="evenodd" />
                            <path d="M6 12a2 2 0 012-2h8a2 2 0 012 2v2a2 2 0 01-2 2H2h2a2 2 0 002-2v-2z" />
                          </svg>
                          {obj.key}
                        </span>
                      ) : (
                        <span className="text-gray-700 flex items-center gap-2">
                          <svg className="w-5 h-5 text-gray-400" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M4 4a2 2 0 012-2h4.586A2 2 0 0112 2.586L15.414 6A2 2 0 0116 7.414V16a2 2 0 01-2 2H6a2 2 0 01-2-2V4z" clipRule="evenodd" />
                          </svg>
                          {obj.key}
                        </span>
                      )}
                    </td>
                    <td className="py-3 px-4 text-gray-700">{obj.size}</td>
                    <td className="py-3 px-4 text-gray-700">{obj.lastModified}</td>
                    <td className="py-3 px-4">
                      <button className="text-blue-600 hover:text-blue-800 text-sm font-medium mr-3">Download</button>
                      <button className="text-red-600 hover:text-red-800 text-sm font-medium">Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Upload Modal */}
      {showUploadModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h2 className="text-xl font-bold text-gray-900 mb-4">Upload Files</h2>
            <div className="border-2 border-dashed border-gray-300 rounded-lg p-8 text-center mb-4">
              <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
              </svg>
              <p className="text-gray-600 mb-2">Drag and drop files here</p>
              <p className="text-sm text-gray-500">or</p>
              <button className="mt-4 px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg">
                Browse Files
              </button>
            </div>
            <div className="flex gap-3 justify-end">
              <button
                onClick={() => setShowUploadModal(false)}
                className="px-4 py-2 text-gray-700 hover:bg-gray-100 rounded-lg"
              >
                Cancel
              </button>
              <button className="px-4 py-2 bg-orange-600 hover:bg-orange-700 text-white rounded-lg">
                Upload
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}