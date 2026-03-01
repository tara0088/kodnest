'use client';

import { useState } from 'react';

interface BuildPanelProps {
  step: number;
  onArtifactUpload: (artifact: string) => void;
  artifact: string | null;
}

export default function BuildPanel({ step, onArtifactUpload, artifact }: BuildPanelProps) {
  const [textToCopy, setTextToCopy] = useState('');
  const [buildStatus, setBuildStatus] = useState<'idle' | 'success' | 'error'>('idle');
  const [screenshot, setScreenshot] = useState<File | null>(null);

  const handleCopy = () => {
    navigator.clipboard.writeText(textToCopy);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setScreenshot(file);
      onArtifactUpload(URL.createObjectURL(file));
    }
  };

  const handleSubmitScreenshot = () => {
    if (screenshot) {
      setBuildStatus('success');
    }
  };

  return (
    <div className="w-1/3 border-l border-gray-200 bg-white p-6 flex flex-col">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Build Panel</h3>
      
      <div className="mb-6">
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Copy This Into Lovable
        </label>
        <textarea
          value={textToCopy}
          onChange={(e) => setTextToCopy(e.target.value)}
          className="w-full h-32 p-3 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          placeholder="Paste instructions here..."
        />
        <button
          onClick={handleCopy}
          className="mt-2 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
        >
          Copy
        </button>
      </div>

      <div className="mb-6">
        <button className="w-full bg-green-600 text-white py-3 px-4 rounded-md hover:bg-green-700 transition-colors font-medium">
          Build in Lovable
        </button>
      </div>

      <div className="mt-auto">
        <div className="flex gap-2">
          <button
            onClick={() => setBuildStatus('success')}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
              buildStatus === 'success'
                ? 'bg-green-100 text-green-800 border border-green-300'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            It Worked
          </button>
          <button
            onClick={() => setBuildStatus('error')}
            className={`flex-1 py-2 px-4 rounded-md font-medium transition-colors ${
              buildStatus === 'error'
                ? 'bg-red-100 text-red-800 border border-red-300'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            Error
          </button>
        </div>

        {buildStatus === 'error' && (
          <div className="mt-4">
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Add Screenshot
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={handleFileUpload}
              className="w-full p-2 border border-gray-300 rounded-md"
            />
            {screenshot && (
              <button
                onClick={handleSubmitScreenshot}
                className="mt-2 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors"
              >
                Submit Screenshot
              </button>
            )}
          </div>
        )}

        {artifact && (
          <div className="mt-4 p-3 bg-green-50 border border-green-200 rounded-md">
            <p className="text-green-800 text-sm font-medium">✓ Artifact uploaded</p>
          </div>
        )}
      </div>
    </div>
  );
}