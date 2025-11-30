import React, { useRef, useState, useCallback } from "react";
import { FaFileUpload } from "react-icons/fa";

const UploadCard = ({ uploadUrl = null }) => {
  const [dragOver, setDragOver] = useState(false);
  const [file, setFile] = useState(null);
  const [progress, setProgress] = useState(0);
  const [status, setStatus] = useState("idle");
  const inputRef = useRef(null);

  const onFiles = useCallback((files) => {
    if (!files || files.length === 0) return;
    const f = files[0];
    setFile(f);
    setProgress(0);
    setStatus("idle");
  }, []);

  const handleDrop = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
    onFiles(e.dataTransfer.files);
  };

  const handleDragOver = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(true);
  };

  const handleDragLeave = (e) => {
    e.preventDefault();
    e.stopPropagation();
    setDragOver(false);
  };

  const openFilePicker = () => inputRef.current && inputRef.current.click();

  const upload = () => {
    if (!file) return;
    setStatus("uploading");
    setProgress(0);

    const target =
      uploadUrl ||
      (import.meta.env.VITE_API_BASE || "http://localhost:4000") +
        "/api/uploads";
    if (target) {
      // Real upload using XHR to get progress events
      const form = new FormData();
      form.append("file", file);
      const xhr = new XMLHttpRequest();
      xhr.open("POST", target);
      xhr.upload.onprogress = (e) => {
        if (e.lengthComputable) {
          const pct = Math.round((e.loaded / e.total) * 100);
          setProgress(pct);
        }
      };
      xhr.onload = () => {
        if (xhr.status >= 200 && xhr.status < 300) {
          setProgress(100);
          setStatus("success");
        } else {
          setStatus("error");
        }
      };
      xhr.onerror = () => setStatus("error");
      xhr.send(form);
    } else {
      // Simulate upload in-browser
      let pct = 0;
      const id = setInterval(() => {
        pct += Math.floor(Math.random() * 15) + 5;
        if (pct >= 100) {
          pct = 100;
          clearInterval(id);
          setProgress(100);
          setStatus("success");
        } else {
          setProgress(pct);
        }
      }, 300);
    }
  };

  const reset = () => {
    setFile(null);
    setProgress(0);
    setStatus("idle");
  };

  const allowed = (f) => {
    if (!f) return false;
    const ext = f.name.split(".").pop().toLowerCase();
    return ["xlsx", "xls", "csv"].includes(ext);
  };

  return (
    <div className="max-w-[70%] border-2 flex flex-col p-8 rounded-lg shadow-lg shadow-blue-600 mx-auto mt-12 bg-blue-600">
      <p className="text-white text-3xl font-bold">Upload your Excel file</p>

      <input
        ref={inputRef}
        type="file"
        className="hidden"
        accept=".xlsx,.xls,.csv"
        onChange={(e) => onFiles(e.target.files)}
      />

      <div
        onClick={openFilePicker}
        onDrop={handleDrop}
        onDragOver={handleDragOver}
        onDragEnter={handleDragOver}
        onDragLeave={handleDragLeave}
        className={`min-w-[50%] max-w-[50%] border-4 border-dashed rounded-lg cursor-pointer transition mt-8 p-4 mx-auto flex flex-col items-center justify-center ${
          dragOver ? "border-white bg-blue-500" : "border-white bg-transparent"
        }`}
      >
        <FaFileUpload className="text-9xl text-white mx-auto m-10 mb-0" />
        <p className="text-white text-center m-4">
          Drag & drop a file here, or click to browse
        </p>
        <p className="text-sm text-white/80">Accepted: .xlsx, .xls, .csv</p>
      </div>

      {file && (
        <div className="bg-white/10 text-white p-4 rounded mt-4">
          <div className="flex items-center justify-between">
            <div>
              <div className="font-semibold">{file.name}</div>
              <div className="text-sm text-white/80">
                {Math.round(file.size / 1024)} KB
              </div>
            </div>
            <div className="text-sm">
              {!allowed(file) && (
                <span className="text-red-300">Unsupported file type</span>
              )}
            </div>
          </div>

          <div className="w-full bg-white/20 h-3 rounded mt-4 overflow-hidden">
            <div
              className={`h-3 bg-green-400 transition-all`}
              style={{ width: `${progress}%` }}
            />
          </div>

          <div className="flex gap-2 mt-4">
            <button
              disabled={status === "uploading" || !allowed(file)}
              onClick={upload}
              className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600 transition disabled:opacity-50"
            >
              {status === "uploading" ? "Uploading..." : "Upload"}
            </button>

            <button
              onClick={reset}
              className="bg-white text-blue-600 px-4 py-2 rounded hover:opacity-90"
            >
              Remove
            </button>
          </div>

          {status === "success" && (
            <div className="text-green-200 mt-3">Upload successful</div>
          )}
          {status === "error" && (
            <div className="text-red-200 mt-3">Upload failed</div>
          )}
        </div>
      )}
    </div>
  );
};

export default UploadCard;
