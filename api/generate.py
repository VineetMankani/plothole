import json
import os
from typing import Optional
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, Field
import google.generativeai as genai
from datetime import datetime

# Initialize FastAPI app
app = FastAPI()

# Configure Gemini API
GEMINI_API_KEY = os.getenv("GEMINI_API_KEY")
if not GEMINI_API_KEY:
    raise ValueError("GEMINI_API_KEY environment variable is not set")

genai.configure(api_key=GEMINI_API_KEY)

# Pydantic models for request/response
class CharacterWithRelation(BaseModel):
    characterId: str
    relationId: str
    otherCharacterId: str


class StoryRequest(BaseModel):
    themeId: str
    characters: list[str]
    relations: list[CharacterWithRelation] = Field(default_factory=list)
    characterContext: str = ""
    themeContext: str = ""
    storyLength: int = Field(default=5, ge=3, le=10)


class StoryResponse(BaseModel):
    story: str
    title: str
    timestamp: int


# Load static data
def load_data(filename: str) -> list[dict]:
    """Load JSON data from public/data directory"""
    try:
        # Try to load from public/data
        path = os.path.join(
            os.path.dirname(__file__), "..", "public", "data", f"{filename}.json"
        )
        with open(path, "r") as f:
            return json.load(f)
    except FileNotFoundError:
        # Fallback: return empty list
        return []


def get_theme_details(theme_id: str) -> dict:
    """Get theme details by ID"""
    themes = load_data("themes")
    for theme in themes:
        if theme["id"] == theme_id:
            return theme
    return None


def get_character_details(char_id: str) -> dict:
    """Get character details by ID"""
    characters = load_data("characters")
    for char in characters:
        if char["id"] == char_id:
            return char
    return None


def get_relation_details(rel_id: str) -> dict:
    """Get relation details by ID"""
    relations = load_data("relations")
    for rel in relations:
        if rel["id"] == rel_id:
            return rel
    return None


def build_gemini_prompt(request: StoryRequest) -> str:
    """Build a detailed prompt for Gemini"""
    theme = get_theme_details(request.themeId)
    if not theme:
        raise ValueError(f"Theme {request.themeId} not found")

    # Get character details
    characters_info = []
    for char_id in request.characters:
        char = get_character_details(char_id)
        if char:
            characters_info.append(
                f"- {char['name']} ({char['archetype']}): {', '.join(char['personality'][:2])}"
            )

    # Get relationship details
    relationships_info = []
    for rel in request.relations:
        char1 = get_character_details(rel.characterId)
        rel_type = get_relation_details(rel.relationId)
        char2 = get_character_details(rel.otherCharacterId)

        if char1 and rel_type and char2:
            relationships_info.append(
                f"- {char1['name']} and {char2['name']}: {rel_type['name']} ({', '.join(rel_type['dynamics'][:2])})"
            )

    # Build prompt
    estimated_words = request.storyLength * 1000
    prompt = f"""You are an expert creative storyteller. Generate an engaging, original story based on the following parameters:

THEME: {theme['name']}
Theme Description: {theme['description']}
Genres: {', '.join(theme['genre'])}

CHARACTERS:
{chr(10).join(characters_info) if characters_info else "- Multiple characters as needed for the story"}

RELATIONSHIPS:
{chr(10).join(relationships_info) if relationships_info else "- Relationships to be developed organically"}

STORY PARAMETERS:
- Estimated Length: {request.storyLength} minutes ({estimated_words} words)
- Target Word Count: approximately {estimated_words} words

ADDITIONAL CONTEXT:
"""

    if request.characterContext:
        prompt += f"\nCharacter Context: {request.characterContext}"
    if request.themeContext:
        prompt += f"\nTheme Context: {request.themeContext}"

    prompt += """

REQUIREMENTS:
1. Create an engaging narrative that incorporates the theme, characters, and relationships
2. Include compelling plot twists and character development
3. Ensure the story length matches the specified duration
4. Make the story immersive and entertaining
5. Include dialogue where appropriate
6. End with a satisfying conclusion

Generate the story now. Start with a compelling title, then provide the full narrative."""

    return prompt


def generate_story_with_gemini(request: StoryRequest) -> str:
    """Generate story using Google Gemini API"""
    try:
        prompt = build_gemini_prompt(request)

        model = genai.GenerativeModel("gemini-2.5-flash")
        response = model.generate_content(prompt)

        if not response.text:
            raise ValueError("Empty response from Gemini")

        return response.text
    except Exception as e:
        print(f"Error calling Gemini API: {e}")
        raise


def parse_story_response(response_text: str) -> tuple[str, str]:
    """Parse the response to extract title and story"""
    lines = response_text.strip().split("\n")

    # Find title (first line that looks like a title)
    title = "Untitled Story"
    story_start_idx = 0

    for i, line in enumerate(lines):
        stripped = line.strip()
        if stripped and not stripped.startswith("#"):
            # Try to identify title
            if i < 3 and len(stripped) < 100 and len(stripped) > 5:
                if not any(
                    word in stripped.lower()
                    for word in ["chapter", "part", "section"]
                ):
                    title = stripped
                    story_start_idx = i + 1
                    break

    # Rest is the story
    story = "\n".join(lines[story_start_idx:]).strip()

    if not story:
        story = response_text.strip()

    return title, story


# API Routes
@app.post("/api/generate")
async def generate(request: StoryRequest) -> StoryResponse:
    """Generate a story based on the provided request"""
    try:
        # Validate request
        if not request.themeId:
            raise HTTPException(status_code=400, detail="Theme ID is required")
        if not request.characters:
            raise HTTPException(
                status_code=400, detail="At least one character is required"
            )

        # Generate story
        story_text = generate_story_with_gemini(request)
        title, story = parse_story_response(story_text)

        return StoryResponse(
            story=story,
            title=title,
            timestamp=int(datetime.now().timestamp() * 1000),
        )

    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
        print(f"Error generating story: {e}")
        raise HTTPException(
            status_code=500,
            detail="Failed to generate story. Please try again with different settings.",
        )


@app.get("/health")
async def health_check():
    """Health check endpoint"""
    return {"status": "ok"}


# Handler for Vercel serverless
from fastapi.middleware.cors import CORSMiddleware

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)


# Export the app for Vercel
handler = app
