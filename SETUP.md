# PlotHole Setup Guide

## Local Development Setup

### Step 1: Get Your Gemini API Key

1. Go to [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click **"Create API Key"**
3. Select or create a new project
4. Copy the generated API key

### Step 2: Clone & Install

```bash
# Clone this repository
git clone <repository-url>
cd plothole

# Install dependencies
npm install
# or: yarn install, pnpm install, bun install
```

### Step 3: Configure Environment

```bash
# Copy the example env file
cp .env.local.example .env.local

# Edit .env.local and add your API key
# GEMINI_API_KEY=your_actual_api_key_here
```

### Step 4: Run Development Server

```bash
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000)

### Step 5: Test Story Generation

1. Open the app in your browser
2. Select a theme from the grid
3. Click on a theme to see details
4. Select 1+ characters from the CHARACTERS section
5. (Optional) Add relationships between characters
6. (Optional) Add plot context and theme modifications
7. Adjust story length with the slider
8. Click **"Generate Story"**

The story will be generated and displayed on a new page with options to:
- Copy shareable link
- Download as text file
- Generate another story

## Project Structure Explained

### Frontend Files

- **`app/page.tsx`** - Main story generator page (themes, characters, context, generation)
- **`app/story/[encoded]/page.tsx`** - Story display page with sharing options
- **`app/api/generate/route.ts`** - API endpoint that calls Gemini for story generation
- **`components/`** - Reusable React components for UI sections

### Data Files

- **`public/data/themes.json`** - 8 story themes
- **`public/data/characters.json`** - 12 character archetypes
- **`public/data/relations.json`** - 10 relationship types

### Key Configuration Files

- **`.env.local`** - Local environment variables (add your API key here)
- **`next.config.mjs`** - Next.js configuration
- **`tailwind.config.ts`** - Tailwind CSS setup
- **`tsconfig.json`** - TypeScript configuration

## How It Works

### Story Generation Flow

```
1. User fills out form:
   ├── Select theme
   ├── Select 1+ characters
   ├── (Optional) Define relationships
   ├── (Optional) Add context
   └── Choose story length

2. Frontend sends request to /api/generate with form data

3. Backend (route handler):
   ├── Validates input
   ├── Loads theme/character/relation data
   ├── Builds detailed prompt for Gemini
   ├── Calls Google Gemini 1.5 Flash API
   └── Returns generated story with title

4. Frontend:
   ├── Encodes story as Base64
   ├── Creates shareable URL
   ├── Redirects to story display page
   └── Saves settings to localStorage
```

### Data Persistence

- **Last Settings**: Saved to browser's localStorage automatically after generation
- **Stories**: Encoded in URL (Base64) - no database needed for sharing
- **Settings Recovery**: When you return to the generator, your last choices are pre-filled

## Customization Guide

### Add a New Theme

Edit `public/data/themes.json`:

```json
{
  "id": "desert_survival",
  "name": "Desert Survival",
  "description": "Stranded in scorching sands with limited supplies",
  "genre": ["Survival", "Adventure"],
  "tags": ["Desert", "Heat", "Team"],
  "image": "desert"
}
```

### Add a New Character

Edit `public/data/characters.json`:

```json
{
  "id": "desert_nomad",
  "name": "Desert Nomad",
  "archetype": "Guide",
  "personality": ["Weathered", "Wise", "Adaptable"],
  "skills": ["Navigation", "Survival", "Insight"]
}
```

### Add a New Relationship Type

Edit `public/data/relations.json`:

```json
{
  "id": "sworn_enemies",
  "name": "Sworn Enemies",
  "description": "Ancient vendetta between two rivals",
  "dynamics": ["Hatred", "Confrontation", "Grudge"],
  "color": "#E84C3D"
}
```

### Modify UI Colors

The app uses Tailwind CSS with a dark blue-to-purple gradient. To change colors:

1. Edit component classes in React files
2. Change gradient: `from-blue-950 via-purple-900 to-blue-950`
3. Change accent colors: `from-cyan-400`, `from-pink-500`, etc.

## Deployment to Vercel

### Option 1: Via Vercel Dashboard (Easiest)

1. Push code to GitHub: `git push origin main`
2. Visit [vercel.com](https://vercel.com)
3. Click **Import Project**
4. Select your GitHub repository
5. Framework: **Next.js** (auto-detected)
6. Add environment variable:
   - Name: `GEMINI_API_KEY`
   - Value: Your actual API key
7. Click **Deploy**

### Option 2: Via Vercel CLI

```bash
# Install Vercel CLI (if not already)
npm i -g vercel

# Deploy
vercel

# Deploy to production
vercel --prod

# Add environment variable
vercel env add GEMINI_API_KEY
# (paste your API key when prompted)

# Redeploy with env var
vercel --prod
```

### Option 3: Via Docker

```bash
# Build image
docker build -t plothole:latest .

# Run container
docker run -p 3000:3000 \
  -e GEMINI_API_KEY=your_key \
  plothole:latest
```

## Troubleshooting

### Issue: "GEMINI_API_KEY is not set"

**Solution**: 
```bash
# Check .env.local file exists
cat .env.local

# Verify it has: GEMINI_API_KEY=your_actual_key
# Restart dev server: npm run dev
```

### Issue: "Failed to generate story"

**Solutions**:
1. Check API key is valid: [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Check quota hasn't been exceeded
3. Try with fewer words (lower story length)
4. Check browser console (F12) for detailed error

### Issue: Story page shows "Failed to load story"

**Solutions**:
1. Reload the page (URL might have been corrupted in clipboard)
2. Generate a new story
3. Check browser console for errors

### Issue: Slow story generation

**Solutions**:
1. Set shorter story length (less tokens = faster)
2. Use fewer characters (simpler prompt)
3. Gemini free tier has rate limits - wait a moment between requests

## Performance Tips

1. **Shorter Stories**: 3-5 minutes generates faster than 8-10 minutes
2. **Fewer Characters**: Simpler prompts generate faster
3. **Browser Cache**: Clear if you notice stale data
4. **Network**: Fast internet speeds up API calls

## Development Tips

### View Network Requests

1. Open browser DevTools (F12)
2. Go to **Network** tab
3. Generate a story
4. Watch `/api/generate` request
5. Click to see full request/response

### Check Console Logs

1. Open browser DevTools (F12)
2. Go to **Console** tab
3. Check for error messages
4. Look for timing information

### Modify Prompt

Edit `/app/api/generate/route.ts` function `buildGeminiPrompt()` to customize how the prompt is constructed for Gemini.

## Next Steps

1. **Test locally** - Generate a few stories, try different themes
2. **Deploy to Vercel** - Takes 2-3 minutes
3. **Share with friends** - Copy shareable story links
4. **Gather feedback** - Use it to improve the app
5. **Add features** - See README.md for ideas

## Getting Help

- **Errors?** Check browser console (F12 → Console tab)
- **API issues?** Visit [Google Gemini Docs](https://ai.google.dev/docs)
- **Next.js questions?** See [Next.js Docs](https://nextjs.org/docs)
- **Stuck?** Check the README.md or raise an issue

## Quick Reference

```bash
# Development
npm run dev              # Start dev server at localhost:3000
npm run build            # Build for production
npm start                # Start production server
npm run lint             # Run linter

# Deployment
vercel                   # Deploy to preview
vercel --prod            # Deploy to production

# Environment
cp .env.local.example .env.local    # Setup env vars
echo "GEMINI_API_KEY=your_key" >> .env.local
```

---

**Happy story generating! 🚀**
