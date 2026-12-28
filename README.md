# Mira — Human-like AI Chatbot

Mira is a friendly AI companion with a responsive chat interface and a small Node.js backend. The backend keeps your API key off the browser.

## Features

- Warm, conversational assistant personality
- Responsive layout for phones and computers
- Conversation context while the page is open
- Server-side API requests
- No API key committed to the repository

## Requirements

- Node.js 18 or newer
- An OpenAI API key

## Run locally

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create your local environment file:

   ```bash
   cp .env.example .env
   ```

3. Open `.env` and replace `put_your_api_key_here` with your API key.
4. Start the app:

   ```bash
   npm start
   ```

5. Visit http://localhost:3000

**Keep `.env` private. Never paste your API key into GitHub, frontend JavaScript, screenshots, or public chats.** The `.gitignore` file excludes it from Git.

## Configure the personality

Edit `systemPrompt` in `server.js`. Mira is designed to sound natural and caring while being honest that she is an AI, not a real person.

## Deploy

Deploy to a Node.js host that supports environment variables. Set `OPENAI_API_KEY` and optionally `OPENAI_MODEL` in the host's secret/environment settings. Do not upload `.env`.

## Privacy

This starter keeps chat history in browser memory only; refreshing the page clears it. Messages are sent to the configured AI API to generate replies. Do not send passwords, financial details, or other sensitive information.

## API

- `GET /api/health` — health check
- `POST /api/chat` — accepts `{ "messages": [{ "role": "user", "content": "Hello" }] }`

## License

MIT
