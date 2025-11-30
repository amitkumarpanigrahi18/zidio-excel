import React from "react";

export default function RecentUploads({ uploads = [] }) {
  if (!uploads || uploads.length === 0)
    return (
      <div className="p-6 bg-white rounded shadow text-center">
        <div className="text-4xl">📭</div>
        <div className="mt-2 text-gray-500">
          No uploads yet. Try uploading an Excel file.
        </div>
      </div>
    );

  return (
    <div className="bg-white rounded shadow overflow-auto">
      <table className="w-full text-sm">
        <thead className="bg-gray-50">
          <tr>
            <th className="p-2 text-left">File Name</th>
            <th className="p-2">Date Uploaded</th>
            <th className="p-2">Chart Count</th>
            <th className="p-2">Actions</th>
          </tr>
        </thead>
        <tbody>
          {uploads.map((u, i) => (
            <tr key={i} className="border-t">
              <td className="p-2">{u.name}</td>
              <td className="p-2">{u.date}</td>
              <td className="p-2 text-center">{u.charts}</td>
              <td className="p-2 text-center">
                <button className="px-2 py-1 bg-blue-500 text-white rounded">
                  Preview
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
