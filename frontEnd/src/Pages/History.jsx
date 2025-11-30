import React, { useEffect, useState } from "react";

export default function History() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [limit, setLimit] = useState(20);
  const [total, setTotal] = useState(0);
  const [q, setQ] = useState("");
  const [type, setType] = useState("");
  const [loading, setLoading] = useState(false);
  const [selected, setSelected] = useState(null);

  const load = async () => {
    setLoading(true);
    const params = new URLSearchParams({ page, limit, q, type });
    const res = await fetch(
      `${
        import.meta.env.VITE_API_BASE || "http://localhost:4000"
      }/api/history?${params.toString()}`
    );
    const data = await res.json();
    setItems(data.items || []);
    setTotal(data.total || 0);
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, [page, limit, q, type]);

  return (
    <div className="p-6">
      <h1 className="text-2xl font-bold mb-4">Activity History</h1>
      <div className="mb-4 flex gap-2">
        <input
          value={q}
          onChange={(e) => setQ(e.target.value)}
          placeholder="Search"
          className="p-2 border rounded"
        />
        <select
          value={type}
          onChange={(e) => setType(e.target.value)}
          className="p-2 border rounded"
        >
          <option value="">All</option>
          <option value="upload">Upload</option>
          <option value="user">User</option>
          <option value="settings">Settings</option>
        </select>
        <select
          value={limit}
          onChange={(e) => setLimit(Number(e.target.value))}
          className="p-2 border rounded"
        >
          <option value={10}>10</option>
          <option value={20}>20</option>
          <option value={50}>50</option>
        </select>
      </div>

      <div className="bg-white rounded shadow overflow-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-50">
            <tr>
              <th className="p-2 text-left">When</th>
              <th className="p-2">Type</th>
              <th className="p-2">Actor</th>
              <th className="p-2">Message</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {items.map((it) => (
              <tr key={it.id} className="border-t">
                <td className="p-2">{new Date(it.date).toLocaleString()}</td>
                <td className="p-2">{it.type}</td>
                <td className="p-2">{it.actorName}</td>
                <td className="p-2">{it.message}</td>
                <td className="p-2 text-center">
                  <button
                    onClick={() => setSelected(it)}
                    className="px-2 py-1 bg-blue-500 text-white rounded"
                  >
                    Details
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="mt-4 flex items-center justify-between">
        <div>Total: {total}</div>
        <div className="flex gap-2">
          <button
            onClick={() => setPage((p) => Math.max(1, p - 1))}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Prev
          </button>
          <div className="px-3 py-1">Page {page}</div>
          <button
            onClick={() => setPage((p) => p + 1)}
            className="px-3 py-1 bg-gray-200 rounded"
          >
            Next
          </button>
        </div>
      </div>

      {selected && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-4 rounded w-2/3">
            <h3 className="font-semibold">Detail</h3>
            <pre className="text-xs mt-2 bg-gray-50 p-2 rounded">
              {JSON.stringify(selected, null, 2)}
            </pre>
            <div className="mt-2 flex justify-end">
              <button
                onClick={() => setSelected(null)}
                className="px-3 py-1 bg-gray-300 rounded"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
