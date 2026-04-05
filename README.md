# PlotHole - AI-Powered Story Generator

PlotHole is a production-ready web application that generates epic collaborative stories using AI. Create amazing narratives with your friends by selecting themes, characters, relationships, and custom context.

![Tech Stack](https://img.shields.io/badge/Next.js-16-black?logo=next.js) ![React](https://img.shields.io/badge/React-19-blue?logo=react) ![TypeScript](https://img.shields.io/badge/TypeScript-5.7-blue) ![Tailwind CSS](https://img.shields.io/badge/Tailwind-4.2-blue?logo=tailwindcss) ![Google Gemini](https://img.shields.io/badge/Google_Gemini-AI-orange)

## Features

- **8 Story Themes** - Choose from survival games, heists, haunted mansions, space colonies, and more
- **12 Character Archetypes** - Select from diverse character types with unique personalities and skills
- **10 Relationship Types** - Define complex relationships between characters (best friends, enemies, forbidden love, etc.)
- **AI-Powered Generation** - Uses Google Gemini 1.5 Flash for fast, creative story generation
- **Customizable Story Length** - Generate stories from 3 to 10 minutes (3,000-10,000 words)
- **Character & Theme Context** - Add custom plot twists and character details
- **Shareable URLs** - Base64-encoded story URLs for easy sharing without database
- **Story Download** - Download generated stories as text files
- **Persistent Settings** - Last used settings saved to localStorage
- **Responsive Design** - Beautiful dark-themed UI optimized for all devices
- **Ad Placeholders** - Ready for monetization integration

## Architecture

### Frontend
- **Framework**: Next.js 16 (App Router)
- **UI**: React 19 with Tailwind CSS 4.2
- **Components**: Modular, reusable React components
- **State Management**: React hooks + localStorage for persistence
- **Data Fetching**: Client-side fetch with error handling

### Backend
- **API**: Next.js Route Handler (TypeScript)
- **AI Engine**: Google Gemini 1.5 Flash API
- **Data**: Static JSON files (themes, characters, relations)
- **Story Encoding**: Base64 for shareable URLs

### Data Structure
```
public/data/
├── themes.json      # 8 story themes with descriptions and genres
├── characters.json  # 12 character archetypes with skills
└── relations.json   # 10 relationship types with dynamics
```

## Quick Start

### Prerequisites
- Node.js 18+ 
- npm, yarn, pnpm, or bun
- Google Gemini API Key

### Local Development

1. **Clone and install**
```bash
git clone <your-repo-url>
cd plothole
npm install
```

2. **Setup environment variables**
```bash
cp .env.local.example .env.local
```
Edit `.env.local` and add your Gemini API key:
```
GEMINI_API_KEY=your_api_key_here
```

3. **Start development server**
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser

4. **Generate a story**
   - Select a theme
   - Add 1+ characters
   - (Optional) Add relationships and context
   - Adjust story length
   - Click "Generate Story"

## Getting Your API Key

1. Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
2. Click "Create API Key"
3. Copy the key to `.env.local`

**Note**: Free tier includes monthly quota. Check [pricing](https://ai.google.dev/pricing) for details.

## Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**
```bash
git push origin main
```

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Click "New Project"
   - Select your repository
   - Framework: Next.js (auto-detected)

3. **Add Environment Variable**
   - In Vercel dashboard: Settings → Environment Variables
   - Add `GEMINI_API_KEY` with your API key
   - Redeploy

4. **Deploy**
```bash
vercel deploy --prod
```

### Deploy Elsewhere

The application can be deployed to any platform that supports Node.js 18+:

**Docker**:
```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY . .
RUN npm install
RUN npm run build
ENV GEMINI_API_KEY=your_key
EXPOSE 3000
CMD ["npm", "start"]
```

**Environment Variables Required**:
- `GEMINI_API_KEY` - Your Google Gemini API key

## Project Structure

```
plothole/
├── app/
│   ├── api/
│   │   └── generate/route.ts      # AI story generation endpoint
│   ├── story/
│   │   └── [encoded]/page.tsx     # Story display & sharing page
│   ├── layout.tsx                 # Root layout with metadata
│   ├── page.tsx                   # Main story generator page
│   └── globals.css                # Global styles
├── components/
│   ├── Header.tsx                 # App header
│   ├── AdPlaceholder.tsx           # Ad slot placeholder
│   ├── ThemeCard.tsx               # Theme selection card
│   ├── ThemeModal.tsx              # Theme details modal
│   ├── CharacterSelector.tsx       # Character selection
│   ├── RelationshipManager.tsx     # Relationship editor
│   ├── ContextInput.tsx            # Context text areas
│   └── StoryLengthSlider.tsx       # Story length control
├── lib/
│   ├── types.ts                   # TypeScript interfaces
│   └── storage.ts                 # localStorage utilities
├── public/
│   └── data/
│       ├── themes.json            # Theme data
│       ├── characters.json        # Character data
│       └── relations.json         # Relationship data
├── next.config.mjs                # Next.js configuration
├── tailwind.config.ts             # Tailwind CSS config
├── tsconfig.json                  # TypeScript config
├── vercel.json                    # Vercel deployment config
└── README.md                      # This file
```

## API Reference

### POST /api/generate

Generate a new story based on theme, characters, and context.

**Request Body**:
```json
{
  "themeId": "survival_game",
  "characters": ["brave_leader", "tech_genius"],
  "relations": [
    {
      "characterId": "brave_leader",
      "relationId": "best_friends",
      "otherCharacterId": "tech_genius"
    }
  ],
  "characterContext": "Add a crazy plot twist in the end",
  "themeContext": "Person 1 secretly likes Person 3",
  "storyLength": 5
}
```

**Response**:
```json
{
  "story": "Long narrative text...",
  "title": "Story Title",
  "timestamp": 1234567890000
}
```

**Error Handling**:
- 400: Missing required fields or invalid theme/character IDs
- 500: API error or story generation failure

### GET /api/generate

Health check endpoint.

## Customization

### Add New Themes

1. Edit `public/data/themes.json`
2. Add a new theme object:
```json
{
  "id": "unique_id",
  "name": "Theme Name",
  "description": "Description",
  "genre": ["Genre1", "Genre2"],
  "tags": ["tag1", "tag2"],
  "image": "image_id"
}
```

### Add New Characters

1. Edit `public/data/characters.json`
2. Add a character object with archetype, personality, and skills

### Add New Relationships

1. Edit `public/data/relations.json`
2. Add a relationship type with dynamics and color

### Customize UI

- **Colors**: Edit Tailwind classes (dark blue to purple gradient)
- **Fonts**: Modify in `app/layout.tsx`
- **Styling**: All components use Tailwind CSS utilities

## Performance Optimization

- **Story Generation**: Uses Gemini 1.5 Flash (faster model)
- **Data Loading**: Static JSON files served from CDN
- **URL Encoding**: Base64 for compact shareable links
- **Client-Side Storage**: localStorage for instant retrieval

## Security Considerations

- ✅ Input validation on all requests
- ✅ API key secured via environment variables
- ✅ CORS configured for API routes
- ✅ No sensitive data in localStorage
- ✅ Base64 encoding prevents URL tampering (not encryption)

**Note**: Base64 encoding is for compactness, not security. Don't store sensitive data in stories.

## Monetization

### Ad Integration
Replace `AdPlaceholder` components with your ad network:

```tsx
// In components/AdPlaceholder.tsx
import { GoogleAdsense } from 'react-adsense';

export function AdPlaceholder() {
  return (
    <GoogleAdsense
      client="ca-pub-xxxxxxxxxxxxxxxx"
      slot="1234567890"
    />
  );
}
```

### Premium Features (Future)
- Export to PDF
- Story history tracking
- Advanced character creation
- Private story sharing

## Troubleshooting

### "GEMINI_API_KEY is not set"
- Verify environment variable is set correctly
- Restart development server: `npm run dev`
- Check Vercel dashboard for correct API key

### Stories not generating
- Check API key quota at Google AI Studio
- Verify all required fields in story form
- Check browser console for API errors

### Slow generation
- Adjust `maxOutputTokens` in `/app/api/generate/route.ts`
- Consider story length vs. wait time

### Base64 decoding errors
- Story URL may be corrupted in clipboard
- Try regenerating the story

## Browser Support

- Chrome/Chromium 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## License

MIT License - feel free to use for personal and commercial projects

## Contributing

Contributions welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Submit a pull request

## Support

For issues and questions:
- Open an issue on GitHub
- Check existing documentation
- Visit Google Gemini API docs

## Acknowledgments

- Built with [Next.js](https://nextjs.org/)
- Powered by [Google Gemini](https://ai.google.dev/)
- Styled with [Tailwind CSS](https://tailwindcss.com/)
- Deployed on [Vercel](https://vercel.com/)

---

**Ready to generate epic stories?** Visit the app and start creating with your friends!
