'use client';

import { useState, useEffect } from 'react';
import { Header } from '@/components/Header';
import { AdPlaceholder } from '@/components/AdPlaceholder';
import { ThemeCard } from '@/components/ThemeCard';
import { ThemeModal } from '@/components/ThemeModal';
import { CharacterSelector } from '@/components/CharacterSelector';
import { RelationshipManager } from '@/components/RelationshipManager';
import { ContextInput } from '@/components/ContextInput';
import { StoryLengthSlider } from '@/components/StoryLengthSlider';
import {
  Theme,
  Character,
  Relation,
  CharacterWithRelation,
  StoryRequest,
  CustomCharacter,
} from '@/lib/types';
import { saveLastSettings, getLastSettings } from '@/lib/storage';
import Link from 'next/link';

export default function Home() {
  const [themes, setThemes] = useState<Theme[]>([]);
  const [characters, setCharacters] = useState<Character[]>([]);
  const [relations, setRelations] = useState<Relation[]>([]);

  const [selectedTheme, setSelectedTheme] = useState<string>('');
  const [selectedCharacters, setSelectedCharacters] = useState<CustomCharacter[]>([]);
  const [selectedRelations, setSelectedRelations] = useState<
    CharacterWithRelation[]
  >([]);
  const [characterContext, setCharacterContext] = useState<string>('');
  const [themeContext, setThemeContext] = useState<string>('');
  const [storyLength, setStoryLength] = useState<number>(5);

  const [modalTheme, setModalTheme] = useState<Theme | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string>('');

  // Load data from JSON files
  useEffect(() => {
    const loadData = async () => {
      try {
        const [themesRes, charactersRes, relationsRes] = await Promise.all([
          fetch('/data/themes.json'),
          fetch('/data/characters.json'),
          fetch('/data/relations.json'),
        ]);

        const themesData = await themesRes.json();
        const charactersData = await charactersRes.json();
        const relationsData = await relationsRes.json();

        setThemes(themesData);
        setCharacters(charactersData);
        setRelations(relationsData);

        // Load last settings from localStorage
        const lastSettings = getLastSettings();
        if (lastSettings.themeId)
          setSelectedTheme(lastSettings.themeId);
        if (lastSettings.characters)
          setSelectedCharacters(lastSettings.characters);
        if (lastSettings.relations) setSelectedRelations(lastSettings.relations);
        if (lastSettings.characterContext)
          setCharacterContext(lastSettings.characterContext);
        if (lastSettings.themeContext)
          setThemeContext(lastSettings.themeContext);
        if (lastSettings.storyLength)
          setStoryLength(lastSettings.storyLength);
      } catch (err) {
        console.error('Failed to load data:', err);
        setError('Failed to load data. Please refresh the page.');
      }
    };

    loadData();
  }, []);

  const handleGenerateStory = async () => {
    if (!selectedTheme || selectedCharacters.length === 0) {
      setError('Please select a theme and at least one character.');
      return;
    }

    setIsLoading(true);
    setError('');

    try {
      const request: StoryRequest = {
        themeId: selectedTheme,
        characters: selectedCharacters,
        relations: selectedRelations,
        characterContext,
        themeContext,
        storyLength,
      };

      // Save settings to localStorage
      saveLastSettings(request);

      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(request),
      });

      if (!response.ok) {
        throw new Error('Failed to generate story');
      }

      const data = await response.json();
      
      // Encode and redirect to story page
      const encoded = encodeURIComponent(
        Buffer.from(JSON.stringify({ ...data, request })).toString('base64')
      );
      window.location.href = `/story/${encoded}`;
    } catch (err) {
      console.error('Error generating story:', err);
      setError(
        'Failed to generate story. Please try again with different settings.'
      );
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-950 via-purple-900 to-blue-950">
      <Header />

      <main className="max-w-7xl mx-auto px-4 py-8 space-y-8">
        {error && (
          <div className="bg-red-900/50 border border-red-500 text-red-200 px-4 py-3 rounded">
            {error}
          </div>
        )}

        {/* Top Ad */}
        <AdPlaceholder />

        {/* Themes Section */}
        <section className="space-y-4">
          <h2 className="text-3xl font-bold text-white">THEMES</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {themes.map((theme) => (
              <ThemeCard
                key={theme.id}
                theme={theme}
                isSelected={selectedTheme === theme.id}
                onSelect={setSelectedTheme}
                onEdit={setModalTheme}
              />
            ))}
          </div>
        </section>

        <ThemeModal theme={modalTheme} onClose={() => setModalTheme(null)} />

        {/* Right Ad */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-3 space-y-8">
            {/* Characters Section */}
            <section className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 p-6 rounded-lg border border-purple-500/50">
              <h2 className="text-2xl font-bold text-white mb-4">CHARACTERS</h2>
              <CharacterSelector
                characters={characters}
                selectedCharacters={selectedCharacters}
                onSelect={(character) =>
                  setSelectedCharacters([...selectedCharacters, character])
                }
                onRemove={(name) =>
                  setSelectedCharacters(
                    selectedCharacters.filter((c) => c.name !== name)
                  )
                }
              />
            </section>

            {/* Relationships Section */}
            <section className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 p-6 rounded-lg border border-purple-500/50">
              <h2 className="text-2xl font-bold text-white mb-4">RELATIONS</h2>
              <RelationshipManager
                characters={characters}
                relations={relations}
                selectedRelations={selectedRelations}
                selectedCharacters={selectedCharacters}
                onAddRelation={(rel) =>
                  setSelectedRelations([...selectedRelations, rel])
                }
                onRemoveRelation={(idx) =>
                  setSelectedRelations(
                    selectedRelations.filter((_, i) => i !== idx)
                  )
                }
              />
            </section>

            {/* Additional Context Section */}
            <section className="bg-gradient-to-br from-purple-900/30 to-blue-900/30 p-6 rounded-lg border border-purple-500/50 space-y-4">
              <h2 className="text-2xl font-bold text-white">ADDITIONAL CONTEXT</h2>

              <ContextInput
                label="CHARACTER"
                value={characterContext}
                onChange={setCharacterContext}
                placeholder="Add a crazy plot twist in the end"
              />

              <ContextInput
                label="THEME"
                value={themeContext}
                onChange={setThemeContext}
                placeholder="Person 1 secretly likes Person 3"
              />

              <StoryLengthSlider
                value={storyLength}
                onChange={setStoryLength}
              />

              <button
                onClick={handleGenerateStory}
                disabled={isLoading || !selectedTheme || selectedCharacters.length === 0}
                className="w-full bg-blue-600 hover:bg-blue-500 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-bold py-3 px-6 rounded-lg transition transform hover:scale-105 active:scale-95"
              >
                {isLoading ? 'Generating Story...' : 'Generate Story'}
              </button>
            </section>
          </div>

          {/* Right Ad */}
          <div className="lg:col-span-1">
            <div className="sticky top-8">
              <AdPlaceholder />
            </div>
          </div>
        </div>

        {/* Bottom Ad */}
        <AdPlaceholder />
      </main>
    </div>
  );
}
