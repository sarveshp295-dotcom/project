# AI Farming Advisor

A full-stack responsive web application that helps farmers ask crop-related questions and receive AI-generated agricultural advice in their regional language.

## Features

- **Multi-Language Support**: Get advice in Hindi, Marathi, Kannada, or English
- **Crop-Specific Guidance**: Tailored advice for Wheat, Rice, Cotton, Sugarcane, and Vegetables
- **Voice Input**: Use browser speech recognition to ask questions in your language
- **Query History**: View and browse all past queries and answers
- **Copy to Clipboard**: Easily share advice with others
- **Mobile-Responsive**: Works seamlessly on all devices
- **Structured Responses**: AI provides answers in a clear format (Problem, Cause, Steps, Prevention)

## Technology Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Supabase Edge Functions
- **Database**: Supabase PostgreSQL
- **AI**: OpenAI GPT-4o-mini
- **Icons**: Lucide React

## Prerequisites

- Node.js 18+ and npm
- Supabase account
- OpenAI API key

## Setup Instructions

### 1. Clone and Install

```bash
npm install
```

### 2. Environment Variables

The Supabase environment variables are already configured. You only need to add your OpenAI API key:

1. Go to [OpenAI Platform](https://platform.openai.com/api-keys)
2. Create a new API key
3. Add it to your Supabase project secrets:
   - Navigate to your Supabase project dashboard
   - Go to Edge Functions settings
   - Add secret: `OPENAI_API_KEY` with your API key value

### 3. Database Setup

The database schema has been automatically created with the following:

- `farming_queries` table with columns:
  - `id`: Unique identifier
  - `crop`: Crop type
  - `language`: Selected language
  - `question`: Farmer's question
  - `answer`: AI-generated advice
  - `created_at`: Timestamp

- Row Level Security (RLS) enabled with public read/insert access

### 4. Edge Function

The `get-farming-advice` edge function has been deployed and handles:
- Receiving crop, language, and question from the frontend
- Calling OpenAI API with a farmer-friendly system prompt
- Storing queries and answers in the database
- Returning structured advice to the user

### 5. Run Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 6. Build for Production

```bash
npm run build
```

## Usage

1. **Select Language**: Choose Hindi, Marathi, Kannada, or English
2. **Select Crop**: Pick the relevant crop type
3. **Ask Question**: Type or use voice input to describe your farming problem
4. **Get Advice**: Receive structured, actionable advice in your selected language
5. **View History**: Switch to the History tab to see all past queries

## Voice Input

Voice input is supported in modern browsers. Make sure to:
- Select a language first
- Grant microphone permissions when prompted
- Click the microphone icon and speak clearly

## API Structure

### Edge Function Endpoint

```
POST /functions/v1/get-farming-advice
```

**Request Body:**
```json
{
  "crop": "Wheat",
  "language": "Hindi",
  "question": "My wheat crop has yellow spots on leaves"
}
```

**Response:**
```json
{
  "answer": "Problem: [description]\nCause: [reasons]\nSteps: [numbered steps]\nPrevention: [tips]"
}
```

## Database Schema

```sql
CREATE TABLE farming_queries (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  crop text NOT NULL,
  language text NOT NULL,
  question text NOT NULL,
  answer text NOT NULL,
  created_at timestamptz DEFAULT now()
);
```

## Security

- Row Level Security (RLS) enabled on all tables
- Public access for reading and inserting (community learning)
- API keys secured in environment variables
- CORS properly configured for edge functions

## Project Structure

```
├── src/
│   ├── components/
│   │   ├── FarmingAdvisor.tsx    # Main advisor form
│   │   └── QueryHistory.tsx       # History view
│   ├── lib/
│   │   └── supabase.ts            # Supabase client
│   ├── App.tsx                    # Main app with routing
│   ├── main.tsx                   # Entry point
│   └── index.css                  # Global styles
├── supabase/
│   └── functions/
│       └── get-farming-advice/
│           └── index.ts           # Edge function
└── package.json
```

## Future Enhancements

- Image upload for crop disease detection
- SMS notifications for advice
- Offline mode with cached responses
- Expert verification system
- Regional crop calendars
- Weather integration

## Support

For issues or questions, please refer to the documentation or contact support.

## License

MIT
