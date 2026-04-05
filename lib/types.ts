export interface Theme {
  id: string;
  name: string;
  description: string;
  genre: string[];
  tags: string[];
  image: string;
}

export interface Character {
  id: string;
  name: string;
  archetype: string;
  personality: string[];
  skills: string[];
}

export interface Relation {
  id: string;
  name: string;
  description: string;
  dynamics: string[];
  color: string;
}

export interface CharacterWithRelation {
  characterId: string;
  relationId: string;
  otherCharacterId: string;
}

export interface CustomCharacter {
  name: string;
  personality: string[];
}

export interface StoryRequest {
  themeId: string;
  characters: CustomCharacter[];
  relations: CharacterWithRelation[];
  characterContext: string;
  themeContext: string;
  storyLength: number; // in minutes (3-10)
}

export interface StoryResponse {
  story: string;
  title: string;
  timestamp: number;
}

export interface ShareableStory extends StoryResponse {
  request: StoryRequest;
}
