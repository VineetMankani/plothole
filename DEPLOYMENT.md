# PlotHole - Deployment Checklist

## Pre-Deployment Verification

### Environment Variables ✅
- [x] `GEMINI_API_KEY` - Added to Vercel environment
  - Get your key from: https://makersuite.google.com/app/apikey
  - This is required for AI story generation

### Frontend Assets
- [x] Data files in `/public/data/`:
  - `themes.json` - 8 story themes with tags
  - `characters.json` - 10 characters with descriptions
  - `relations.json` - 7 relationship types

### Components Built
- [x] **Header** - PlotHole branding and navigation
- [x] **AdPlaceholder** - Google Ads placeholders throughout
- [x] **ThemeCard** - Theme selection cards
- [x] **ThemeModal** - Theme details popup
- [x] **CharacterSelector** - Character selection UI
- [x] **RelationshipManager** - Relationship management system
- [x] **ContextInput** - Character and theme context inputs
- [x] **StoryLengthSlider** - Story duration selector (3-10 mins)

### Pages
- [x] `/` - Main generator page with full UI
- [x] `/story/[encoded]` - Story display and sharing page

### Backend API
- [x] `/api/generate` - POST endpoint for story generation
  - Handles theme selection
  - Validates character and relationship inputs
  - Integrates with Google Gemini API
  - Returns generated story with metadata

### Styling & Design
- [x] Dark blue-to-purple gradient background (#0F172A → #1E3A5F)
- [x] Custom color tokens for theme
- [x] Responsive design with Tailwind CSS v4
- [x] All components styled matching mockups

### Storage & Persistence
- [x] localStorage for last used settings
- [x] Base64 URL encoding for story sharing
- [x] No database required (stateless design)

### Configuration
- [x] `next.config.mjs` - Next.js 14 setup
- [x] `vercel.json` - Vercel deployment config
- [x] `requirements.txt` - Python dependencies for API
- [x] `.env.example` - Environment variables template

## Deployment Steps

### Option 1: Deploy to Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Set `GEMINI_API_KEY` in Vercel Environment Variables
3. Deploy - Vercel will automatically handle:
   - Next.js build
   - Python serverless functions
   - Static asset serving

### Option 2: Local Development
1. Copy `.env.local.example` to `.env.local`
2. Add your `GEMINI_API_KEY`
3. Run: `pnpm install`
4. Run: `pnpm dev`
5. Open: http://localhost:3000

## Post-Deployment Testing

- [ ] Load main page - verify gradient background and all sections
- [ ] Select a theme - should open modal
- [ ] Add characters - UI should update
- [ ] Add relationships - verify connection UI
- [ ] Generate story - should call API and display result
- [ ] Share story - URL encoding should work
- [ ] View shared story - should decode and display correctly
- [ ] Mobile responsive - check on mobile device

## Production Ready Features

✅ **Security**
- Environment variables for sensitive keys
- No credentials in client code
- Input sanitization on backend
- CORS handling for API calls

✅ **Performance**
- Static JSON data loading
- Client-side state management
- Efficient Base64 URL encoding
- Streaming API responses

✅ **User Experience**
- Loading states during generation
- Error handling with fallbacks
- localStorage persistence
- Shareable story URLs

✅ **SEO & Metadata**
- Proper meta tags in layout
- Open Graph support
- Mobile viewport config
- Semantic HTML structure

## Troubleshooting

### API Key Not Working
- Verify key is correctly set in Vercel Environment Variables
- Check key has Generative AI API enabled
- Test key directly with Gemini API

### Stories Not Generating
- Check console for error messages
- Verify all inputs are filled
- Check API rate limits
- Review Gemini API quota

### Styling Issues
- Clear browser cache
- Hard refresh (Ctrl+Shift+R)
- Check dark mode is enabled
- Verify CSS file is loading

## Support

For issues:
1. Check README.md for setup instructions
2. Review SETUP.md for detailed guidance
3. Check debug logs in browser console
4. Review API error responses in network tab
