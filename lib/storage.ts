import { ShareableStory, StoryRequest } from './types';

const STORAGE_KEYS = {
  LAST_THEME: 'plothole_last_theme',
  LAST_CHARACTERS: 'plothole_last_characters',
  LAST_RELATIONS: 'plothole_last_relations',
  LAST_CHARACTER_CONTEXT: 'plothole_last_character_context',
  LAST_THEME_CONTEXT: 'plothole_last_theme_context',
  LAST_STORY_LENGTH: 'plothole_last_story_length',
};

// Client-side localStorage utilities
export const saveLastSettings = (request: Partial<StoryRequest>): void => {
  if (typeof window === 'undefined') return;

  try {
    if (request.themeId) {
      localStorage.setItem(STORAGE_KEYS.LAST_THEME, request.themeId);
    }
    if (request.characters) {
      localStorage.setItem(
        STORAGE_KEYS.LAST_CHARACTERS,
        JSON.stringify(request.characters)
      );
    }
    if (request.relations) {
      localStorage.setItem(
        STORAGE_KEYS.LAST_RELATIONS,
        JSON.stringify(request.relations)
      );
    }
    if (request.characterContext) {
      localStorage.setItem(
        STORAGE_KEYS.LAST_CHARACTER_CONTEXT,
        request.characterContext
      );
    }
    if (request.themeContext) {
      localStorage.setItem(
        STORAGE_KEYS.LAST_THEME_CONTEXT,
        request.themeContext
      );
    }
    if (request.storyLength) {
      localStorage.setItem(
        STORAGE_KEYS.LAST_STORY_LENGTH,
        request.storyLength.toString()
      );
    }
  } catch (error) {
    console.error('Failed to save settings to localStorage:', error);
  }
};

export const getLastSettings = (): Partial<StoryRequest> => {
  if (typeof window === 'undefined') return {};

  try {
    const settings: Partial<StoryRequest> = {};

    const lastTheme = localStorage.getItem(STORAGE_KEYS.LAST_THEME);
    if (lastTheme) settings.themeId = lastTheme;

    const lastCharacters = localStorage.getItem(STORAGE_KEYS.LAST_CHARACTERS);
    if (lastCharacters) settings.characters = JSON.parse(lastCharacters);

    const lastRelations = localStorage.getItem(STORAGE_KEYS.LAST_RELATIONS);
    if (lastRelations) settings.relations = JSON.parse(lastRelations);

    const lastCharacterContext = localStorage.getItem(
      STORAGE_KEYS.LAST_CHARACTER_CONTEXT
    );
    if (lastCharacterContext) settings.characterContext = lastCharacterContext;

    const lastThemeContext = localStorage.getItem(
      STORAGE_KEYS.LAST_THEME_CONTEXT
    );
    if (lastThemeContext) settings.themeContext = lastThemeContext;

    const lastStoryLength = localStorage.getItem(
      STORAGE_KEYS.LAST_STORY_LENGTH
    );
    if (lastStoryLength) settings.storyLength = parseInt(lastStoryLength, 10);

    return settings;
  } catch (error) {
    console.error('Failed to retrieve settings from localStorage:', error);
    return {};
  }
};

// URL encoding/decoding for shareable stories
export const encodeStoryToUrl = (story: ShareableStory): string => {
  try {
    const json = JSON.stringify(story);
    const encoded = Buffer.from(json).toString('base64');
    return encoded;
  } catch (error) {
    console.error('Failed to encode story:', error);
    throw new Error('Failed to encode story');
  }
};

export const decodeStoryFromUrl = (encoded: string): ShareableStory => {
  try {
    const json = Buffer.from(encoded, 'base64').toString('utf-8');
    const story = JSON.parse(json) as ShareableStory;
    return story;
  } catch (error) {
    console.error('Failed to decode story:', error);
    throw new Error('Failed to decode story');
  }
};
