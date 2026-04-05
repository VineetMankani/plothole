'use client';

import { useState } from 'react';
import { Character, CustomCharacter } from '@/lib/types';

interface CharacterSelectorProps {
  characters: Character[];
  selectedCharacters: CustomCharacter[];
  onSelect: (character: CustomCharacter) => void;
  onRemove: (characterName: string) => void;
}

export function CharacterSelector({
  characters,
  selectedCharacters,
  onSelect,
  onRemove,
}: CharacterSelectorProps) {
  const [charName, setCharName] = useState('');
  const [selectedTraits, setSelectedTraits] = useState<string[]>([]);
  const [expandedCharIdx, setExpandedCharIdx] = useState<number | null>(null);

  const availableTraits = Array.from(
    new Set(characters.flatMap((c) => c.personality))
  );

  const handleAddCharacter = () => {
    if (!charName.trim() || selectedTraits.length === 0) {
      return;
    }

    onSelect({
      name: charName,
      personality: selectedTraits,
    });

    setCharName('');
    setSelectedTraits([]);
  };

  const toggleTrait = (trait: string) => {
    setSelectedTraits((prev) =>
      prev.includes(trait) ? prev.filter((t) => t !== trait) : [...prev, trait]
    );
  };

  return (
    <div className="space-y-4">
      <div>
        <h3 className="text-white font-bold mb-3">Selected Characters ({selectedCharacters.length}/10)</h3>
        {selectedCharacters.length === 0 ? (
          <p className="text-gray-400 text-sm">No characters added yet</p>
        ) : (
          <div className="space-y-2">
            {selectedCharacters.map((char, idx) => (
              <div
                key={idx}
                className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-4 py-3 rounded-lg flex items-start justify-between"
              >
                <div className="flex-1">
                  <div className="font-bold">{char.name}</div>
                  <div className="text-sm text-pink-100">{char.personality.join(', ')}</div>
                </div>
                <button
                  onClick={() => onRemove(char.name)}
                  className="hover:bg-black/20 px-2 py-1 rounded transition"
                  aria-label={`Remove ${char.name}`}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <div className="bg-blue-900/30 border border-blue-500/30 p-4 rounded-lg space-y-3">
        <h3 className="text-white font-bold">Add New Character</h3>
        
        <input
          type="text"
          value={charName}
          onChange={(e) => setCharName(e.target.value)}
          placeholder="Character name..."
          maxLength={30}
          disabled={selectedCharacters.length >= 10}
          className="w-full bg-blue-950/50 border border-blue-500/50 text-white px-3 py-2 rounded placeholder-gray-400 focus:outline-none focus:border-blue-400 disabled:opacity-50"
        />

        <div>
          <p className="text-white text-sm font-semibold mb-2">Select Personality Traits:</p>
          <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-32 overflow-y-auto">
            {availableTraits.map((trait) => (
              <button
                key={trait}
                onClick={() => toggleTrait(trait)}
                className={`px-3 py-1 rounded text-sm transition ${
                  selectedTraits.includes(trait)
                    ? 'bg-purple-600 text-white'
                    : 'bg-blue-900/50 text-blue-200 hover:bg-blue-800/50'
                }`}
              >
                {trait}
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleAddCharacter}
          disabled={!charName.trim() || selectedTraits.length === 0 || selectedCharacters.length >= 10}
          className="w-full bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 disabled:opacity-50 disabled:cursor-not-allowed text-white px-4 py-2 rounded font-semibold transition"
        >
          + Add Character
        </button>
      </div>
    </div>
  );
}
