'use client';

import { Character, Relation, CharacterWithRelation, CustomCharacter } from '@/lib/types';
import { useState } from 'react';

interface RelationshipManagerProps {
  characters: Character[];
  relations: Relation[];
  selectedRelations: CharacterWithRelation[];
  selectedCharacters: CustomCharacter[];
  onAddRelation: (relation: CharacterWithRelation) => void;
  onRemoveRelation: (index: number) => void;
}

export function RelationshipManager({
  characters,
  relations,
  selectedRelations,
  selectedCharacters,
  onAddRelation,
  onRemoveRelation,
}: RelationshipManagerProps) {
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    characterId: '',
    relationId: '',
    otherCharacterId: '',
  });

  const handleAddRelation = () => {
    if (
      formData.characterId &&
      formData.relationId &&
      formData.otherCharacterId
    ) {
      onAddRelation(formData as CharacterWithRelation);
      setFormData({ characterId: '', relationId: '', otherCharacterId: '' });
      setShowForm(false);
    }
  };

  const getRelationName = (id: string) =>
    relations.find((r) => r.id === id)?.name || 'Unknown';

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-white font-bold">Relationships</h3>
        <button
          onClick={() => setShowForm(!showForm)}
          className="bg-white text-gray-900 px-3 py-1 rounded font-semibold hover:bg-gray-100 transition"
        >
          + ADD
        </button>
      </div>

      {showForm && (
        <div className="bg-gradient-to-br from-purple-900/50 to-blue-900/50 p-4 rounded border border-purple-500 space-y-3">
          <div>
            <label className="text-gray-300 text-sm block mb-2">
              Character 1
            </label>
            <select
              value={formData.characterId}
              onChange={(e) =>
                setFormData({ ...formData, characterId: e.target.value })
              }
              className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-700"
            >
              <option value="">Select character</option>
              {selectedCharacters.map((c, idx) => (
                <option key={idx} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-gray-300 text-sm block mb-2">
              Relationship
            </label>
            <select
              value={formData.relationId}
              onChange={(e) =>
                setFormData({ ...formData, relationId: e.target.value })
              }
              className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-700"
            >
              <option value="">Select relationship</option>
              {relations.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="text-gray-300 text-sm block mb-2">
              Character 2
            </label>
            <select
              value={formData.otherCharacterId}
              onChange={(e) =>
                setFormData({ ...formData, otherCharacterId: e.target.value })
              }
              className="w-full bg-gray-800 text-white px-3 py-2 rounded border border-gray-700"
            >
              <option value="">Select character</option>
              {selectedCharacters.map((c, idx) => (
                <option key={idx} value={c.name}>
                  {c.name}
                </option>
              ))}
            </select>
          </div>

          <div className="flex gap-2">
            <button
              onClick={handleAddRelation}
              className="flex-1 bg-blue-600 hover:bg-blue-500 text-white px-3 py-2 rounded transition"
            >
              Add Relation
            </button>
            <button
              onClick={() => setShowForm(false)}
              className="flex-1 bg-gray-700 hover:bg-gray-600 text-white px-3 py-2 rounded transition"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      <div className="space-y-2">
        {selectedRelations.length === 0 ? (
          <p className="text-gray-400 text-sm">No relationships added</p>
        ) : (
          selectedRelations.map((rel, idx) => (
            <div
              key={idx}
              className="bg-gradient-to-r from-cyan-600/30 to-blue-600/30 p-3 rounded border border-cyan-500/50 flex justify-between items-center"
            >
              <div className="text-white text-sm">
                <span>{rel.characterId}</span>
                <span className="text-cyan-300 mx-2">
                  {getRelationName(rel.relationId)}
                </span>
                <span>{rel.otherCharacterId}</span>
              </div>
              <button
                onClick={() => onRemoveRelation(idx)}
                className="text-red-400 hover:text-red-300 transition"
                aria-label="Remove relationship"
              >
                ✕
              </button>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
