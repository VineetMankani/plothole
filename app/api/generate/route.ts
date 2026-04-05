import { NextRequest, NextResponse } from 'next/server';

export const runtime = 'nodejs';

interface CharacterWithRelation {
  characterId: string;
  relationId: string;
  otherCharacterId: string;
}

interface StoryRequest {
  themeId: string;
  characters: string[];
  relations: CharacterWithRelation[];
  characterContext: string;
  themeContext: string;
  storyLength: number;
}

interface StoryResponse {
  story: string;
  title: string;
  timestamp: number;
}

// Load data files
async function loadData(filename: string): Promise<any[]> {
  try {
    const response = await fetch(
      `${process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : 'http://localhost:3000'}/data/${filename}.json`
    );
    return await response.json();
  } catch (error) {
    console.error(`Failed to load ${filename}:`, error);
    return [];
  }
}

function getThemeDetails(themeId: string, themes: any[]): any {
  return themes.find((t) => t.id === themeId);
}

function getCharacterDetails(charId: string, characters: any[]): any {
  return characters.find((c) => c.id === charId);
}

function getRelationDetails(relId: string, relations: any[]): any {
  return relations.find((r) => r.id === relId);
}

function buildGeminiPrompt(
  request: StoryRequest,
  theme: any,
  characters: any[],
  relations: any[],
  relationDetails: any[]
): string {
  // Build character info from custom characters
  const charactersInfo = request.characters
    .map((c) => `- ${c.name}: ${c.personality.join(', ')}`)
    .join('\n');

  // Build relationship info - using character names directly
  const relationshipsInfo = request.relations
    .map((rel) => {
      const char1 = request.characters.find((c) => c.name === rel.characterId);
      const relType = getRelationDetails(rel.relationId, relationDetails);
      const char2 = request.characters.find((c) => c.name === rel.otherCharacterId);

      if (char1 && relType && char2) {
        return `- ${char1.name} and ${char2.name}: ${relType.name} (${relType.dynamics
          .slice(0, 2)
          .join(', ')})`;
      }
      return '';
    })
    .filter((x) => x)
    .join('\n');

  const estimatedWords = request.storyLength * 1000;

  let prompt = `You are an expert creative storyteller. Generate an engaging, original story based on the following parameters:

THEME: ${theme.name}
Theme Description: ${theme.description}
Genres: ${theme.genre.join(', ')}

CHARACTERS:
${charactersInfo || '- Multiple characters as needed for the story'}

RELATIONSHIPS:
${relationshipsInfo || '- Relationships to be developed organically'}

STORY PARAMETERS:
- Estimated Length: ${request.storyLength} minutes (${estimatedWords} words)
- Target Word Count: approximately ${estimatedWords} words

ADDITIONAL CONTEXT:`;

  if (request.characterContext) {
    prompt += `\nCharacter Context: ${request.characterContext}`;
  }
  if (request.themeContext) {
    prompt += `\nTheme Context: ${request.themeContext}`;
  }

  prompt += `

REQUIREMENTS:
1. Create an engaging narrative that incorporates the theme, characters, and relationships
2. Include compelling plot twists and character development
3. Ensure the story length matches the specified duration
4. Make the story immersive and entertaining
5. Include dialogue where appropriate
6. End with a satisfying conclusion

Generate the story now. Start with a compelling title, then provide the full narrative.`;

  return prompt;
}

function parseStoryResponse(responseText: string): { title: string; story: string } {
  const lines = responseText.trim().split('\n');

  let title = 'Untitled Story';
  let storyStartIdx = 0;

  for (let i = 0; i < lines.length; i++) {
    const stripped = lines[i].trim();
    if (stripped && !stripped.startsWith('#')) {
      if (i < 3 && stripped.length < 100 && stripped.length > 5) {
        const lowerStripped = stripped.toLowerCase();
        if (!['chapter', 'part', 'section'].some((w) => lowerStripped.includes(w))) {
          title = stripped;
          storyStartIdx = i + 1;
          break;
        }
      }
    }
  }

  const story = lines.slice(storyStartIdx).join('\n').trim() || responseText.trim();

  return { title, story };
}

async function generateStoryWithGemini(
  request: StoryRequest,
  theme: any,
  characters: any[],
  relations: any[],
  relationDetails: any[]
): Promise<string> {
  const prompt = buildGeminiPrompt(
    request,
    theme,
    characters,
    relations,
    relationDetails
  );

  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey) {
    throw new Error('GEMINI_API_KEY environment variable is not set');
  }

  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      contents: [
        {
          parts: [
            {
              text: prompt,
            },
          ],
        },
      ],
      generationConfig: {
        maxOutputTokens: Math.ceil(request.storyLength * 350), // Adjust based on storyLength
        temperature: 1.0,
      },
    }),
    cache: 'no-store',
  });

  if (!response.ok) {
    const errorData = await response.json();
    console.error('Gemini API error:', errorData);
    throw new Error(`Gemini API error: ${response.statusText}`);
  }

  const data = await response.json();

  if (!data.candidates || !data.candidates[0] || !data.candidates[0].content) {
    throw new Error('Invalid response from Gemini API');
  }

  const textContent = data.candidates[0].content.parts
    .filter((p: any) => p.text)
    .map((p: any) => p.text)
    .join('\n');

  if (!textContent) {
    throw new Error('Empty response from Gemini API');
  }

  return textContent;
}

export async function POST(request: NextRequest) {
  try {
    const body = (await request.json()) as StoryRequest;

    // Validate request
    if (!body.themeId) {
      return NextResponse.json(
        { error: 'Theme ID is required' },
        { status: 400 }
      );
    }
    if (!body.characters || body.characters.length === 0) {
      return NextResponse.json(
        { error: 'At least one character is required' },
        { status: 400 }
      );
    }

    // Load all necessary data
    const [themes, characters, relations] = await Promise.all([
      loadData('themes'),
      loadData('characters'),
      loadData('relations'),
    ]);

    const theme = getThemeDetails(body.themeId, themes);
    if (!theme) {
      return NextResponse.json(
        { error: `Theme ${body.themeId} not found` },
        { status: 400 }
      );
    }

    // Get relation details
    const relationDetails = body.relations
      .map((rel) => ({
        ...rel,
        relation: getRelationDetails(rel.relationId, relations),
      }))
      .filter((r) => r.relation);

    // Generate story
    const storyText = await generateStoryWithGemini(
      body,
      theme,
      characters,
      relations,
      relationDetails.map((r) => r.relation)
    );

    const { title, story } = parseStoryResponse(storyText);

    const response: StoryResponse = {
      story,
      title,
      timestamp: Date.now(),
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error generating story:', error);
    return NextResponse.json(
      {
        error:
          'Failed to generate story. Please try again with different settings.',
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({ status: 'ok' });
}
