interface StoryLengthSliderProps {
  value: number;
  onChange: (value: number) => void;
}

export function StoryLengthSlider({ value, onChange }: StoryLengthSliderProps) {
  return (
    <div className="space-y-4">
      <h3 className="text-white font-bold text-lg">STORY LENGTH</h3>
      <div className="flex items-center gap-4">
        <div className="text-white text-sm font-semibold">{value} mins</div>
        <input
          type="range"
          min="3"
          max="10"
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value, 10))}
          className="flex-1 h-2 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg appearance-none cursor-pointer"
          style={{
            WebkitAppearance: 'none',
          }}
        />
        <div className="text-gray-400 text-sm">{Math.ceil(value * 1000)} words</div>
      </div>
      <div className="flex justify-between text-gray-400 text-xs">
        <span>3 mins</span>
        <span>10 mins</span>
      </div>
    </div>
  );
}
