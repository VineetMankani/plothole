import { Theme } from '@/lib/types';
import { useEffect, useRef } from 'react';

interface ThemeModalProps {
  theme: Theme | null;
  onClose: () => void;
}

export function ThemeModal({ theme, onClose }: ThemeModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);

  useEffect(() => {
    if (theme) {
      dialogRef.current?.showModal();
    } else {
      dialogRef.current?.close();
    }
  }, [theme]);

  if (!theme) return null;

  return (
    <dialog
      ref={dialogRef}
      className="rounded-lg backdrop:bg-black/50 max-w-2xl w-full p-6 bg-gradient-to-b from-gray-900 to-gray-800 border-2 border-purple-500"
      onClose={onClose}
    >
      <div className="flex justify-between items-start mb-4">
        <h2 className="text-3xl font-bold text-white">{theme.name}</h2>
        <button
          onClick={onClose}
          className="text-gray-400 hover:text-white transition"
          aria-label="Close modal"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M6 18L18 6M6 6l12 12"
            />
          </svg>
        </button>
      </div>

      <div className="text-gray-300 mb-6">
        <p className="leading-relaxed">{theme.description}</p>
      </div>

      <div className="mb-4">
        <h3 className="text-white font-semibold mb-2">Genres:</h3>
        <div className="flex flex-wrap gap-2">
          {theme.genre.map((g) => (
            <span
              key={g}
              className="bg-purple-600 text-white px-3 py-1 rounded-full text-sm"
            >
              {g}
            </span>
          ))}
        </div>
      </div>

      <div className="mb-6">
        <h3 className="text-white font-semibold mb-2">Tags:</h3>
        <div className="flex flex-wrap gap-2">
          {theme.tags.map((tag) => (
            <span
              key={tag}
              className="bg-blue-700/50 text-blue-100 px-3 py-1 rounded text-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>

      <div className="flex gap-3 justify-end">
        <button
          onClick={onClose}
          className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-600 transition"
        >
          Close
        </button>
      </div>
    </dialog>
  );
}
