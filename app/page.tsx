"use client";
import React, { useState } from 'react';
import axios from 'axios';

const VideoDownloader = () => {
  const [url, setUrl] = useState('');
  const [loading, setLoading] = useState(false);

const handleDownload = async () => {
    if (!url) return alert("Please paste a URL");
    
    // 1. Encode the URL to handle special characters correctly
    const encodedUrl = encodeURIComponent(url);
    
    // 2. Point directly to your backend endpoint 
    // Note: Use your actual route from src/route/route.ts
    const downloadUrl = `${process.env.NEXT_PUBLIC_API_URL}/dsa/asd?url=${encodedUrl}`;

    try {
      // 3. Trigger the browser's native download manager
      // This works because your backend sets 'Content-Disposition: attachment'
      window.location.assign(downloadUrl);
      
      // Optional: Since window.location won't "await", you might want to 
      // show a brief message or simple loading state
    } catch (error) {
      console.error("Download failed", error);
      alert("Error starting download.");
    }
  };

  return (
    <div className="flex flex-col items-center p-10 bg-gray-900 min-h-screen text-white">
      <h1 className="text-3xl font-bold mb-6">Universal Video Downloader</h1>
      <div className="w-full max-w-md flex flex-col gap-4">
        <input
          type="text"
          placeholder="Paste video URL here..."
          className="p-3 rounded bg-gray-800 border border-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
        />
        <button
          onClick={handleDownload}
          disabled={loading}
          className={`p-3 rounded font-bold transition ${
            loading ? 'bg-gray-600 cursor-not-allowed' : 'bg-blue-600 hover:bg-blue-700'
          }`}
        >
          {loading ? 'Processing...' : 'Download Video'}
        </button>
      </div>
    </div>
  );
};

export default VideoDownloader;