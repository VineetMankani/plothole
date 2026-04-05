'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { ShareableStory } from '@/lib/types';
import Link from 'next/link';
import { useParams } from 'next/navigation';

export default function StoryPage() {
  const params = useParams();
  const [story, setStory] = useState<ShareableStory | null>(null);
  const [error, setError] = useState<string>('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    try {
      const encoded = params.encoded as string;
      const decoded = Buffer.from(decodeURIComponent(encoded), 'base64').toString(
        'utf-8'
      );
      const parsedStory = JSON.parse(decoded) as ShareableStory;
      setStory(parsedStory);
    } catch (err) {
      console.error('Failed to decode story:', err);
      setError('Failed to load story. The link may be invalid or corrupted.');
    }
  }, [params.encoded]);

  const handleCopyLink = async () => {
    if (!params.encoded) return;
    
    const shareUrl = `${window.location.origin}/story/${params.encoded}`;
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy to clipboard:', err);
    }
  };

  const handleDownloadStory = () => {
    if (!story) return;

    const content = `${story.title}\n\n${story.story}`;
    const element = document.createElement('a');
    element.setAttribute(
      'href',
      'data:text/plain;charset=utf-8,' + encodeURIComponent(content)
    );
    element.setAttribute('download', `${story.title}.txt`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-950 via-purple-900 to-blue-950">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded mb-4">
            {error}
          </div>
          <Link
            href="/"
            className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-4 rounded transition"
          >
            ← Back to Generator
          </Link>
        </main>
      </div>
    );
  }

  if (!story) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-950 via-purple-900 to-blue-950">
        <Header />
        <main className="max-w-4xl mx-auto px-4 py-8">
          <div className="text-center text-white">Loading story...</div>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-purple-900 to-blue-950">
      <Header />

      <main className="max-w-4xl mx-auto px-4 py-8 space-y-8">
        {/* Top Ad */}
        <AdPlaceholder />

        {/* Story Display */}
        <div className="bg-gradient-to-br from-gray-900 to-gray-800 rounded-lg border-2 border-purple-500 p-8 space-y-6">
          <div>
            <h1 className="text-4xl font-bold text-white mb-4 text-balance">
              {story.title}
            </h1>
            <div className="text-gray-400 text-sm space-y-1">
              <p>
                Theme:{' '}
                <span className="text-gray-300">
                  {story.request.themeId}
                </span>
              </p>
              <p>
                Characters:{' '}
                <span className="text-gray-300">
                  {story.request.characters.length}
                </span>
              </p>
              <p>
                Generated:{' '}
                <span className="text-gray-300">
                  {new Date(story.timestamp).toLocaleString()}
                </span>
              </p>
            </div>
          </div>

          <div className="border-t border-purple-500/30 pt-6">
            <div className="prose prose-invert max-w-none">
              <p className="text-gray-200 leading-relaxed whitespace-pre-wrap text-lg">
                {story.story}
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap gap-3 justify-between items-center pt-6 border-t border-purple-500/30">
            <Link
              href="/"
              className="bg-blue-600 hover:bg-blue-500 text-white font-bold py-2 px-6 rounded transition transform hover:scale-105 active:scale-95"
            >
              ← Generate Another
            </Link>

            <div className="flex gap-2">
              <button
                onClick={handleCopyLink}
                className="bg-cyan-600 hover:bg-cyan-500 text-white font-bold py-2 px-6 rounded transition transform hover:scale-105 active:scale-95"
              >
                {copied ? '✓ Copied!' : 'Copy Link'}
              </button>
              <button
                onClick={handleDownloadStory}
                className="bg-purple-600 hover:bg-purple-500 text-white font-bold py-2 px-6 rounded transition transform hover:scale-105 active:scale-95"
              >
                Download
              </button>
            </div>
          </div>
        </div>

        {/* Bottom Ad */}
        <AdPlaceholder />
      </main>
    </div>
  );
}
