import { Theme } from '@/lib/types';

interface ThemeCardProps {
  theme: Theme;
  isSelected: boolean;
  onSelect: (themeId: string) => void;
  onEdit: (theme: Theme) => void;
}

export function ThemeCard({
  theme,
  isSelected,
  onSelect,
  onEdit,
}: ThemeCardProps) {
  return (
    <div
      className={`rounded-lg overflow-hidden cursor-pointer transform transition-all hover:scale-105 ${
        isSelected
          ? 'ring-4 ring-cyan-400 shadow-lg shadow-cyan-400/50'
          : 'hover:shadow-lg'
      }`}
      onClick={() => onSelect(theme.id)}
    >
      <div className="bg-gradient-to-b from-blue-400 to-blue-600 p-4 min-h-32 relative">
        <h3 className="font-bold text-white text-lg mb-2">{theme.name}</h3>
        <p className="text-white text-xs line-clamp-2 mb-3">
          {theme.description}
        </p>
        <div className="flex flex-wrap gap-1">
          {theme.genre.map((g) => (
            <span
              key={g}
              className="text-xs bg-purple-600 text-white px-2 py-1 rounded"
            >
              {g}
            </span>
          ))}
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation();
            onEdit(theme);
          }}
          className="absolute top-2 right-2 text-white hover:text-cyan-200 transition"
          aria-label="Edit theme"
        >
          <svg
            className="w-5 h-5"
            fill="none"
            stroke="currentColor"
            viewBox="0 0 24 24"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </button>
      </div>
    </div>
  );
}
