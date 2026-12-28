# Deep Research AI Agent

An Express.js and LangGraph backend for an AI research agent powered by Google Gemini and Ateve web search and URL fetching tools.

## Architecture

The agent runs a stateful tool-calling loop built with `@langchain/langgraph` (`backend/graph.js`):

```text
__start__ ──▶ llm ──(has tool_calls?)──▶ toolNode ──┐
               ▲                                     │
               └─────────────────────────────────────┘
               │
               └──(no tool_calls)──▶ __end__
```

- **LLM (`backend/config/llm.js`)**: `ChatGoogle` (`@langchain/google`) configured with `gemini-3.5-flash-lite`.
- **Tools**:
  - `web_search_tool` (`backend/tools/webSearchTools.js`): Searches the web using `ateve.search` (`max_results: 10`, `safe_search: true`).
  - `fetch_url_tool` (`backend/tools/fetchTool.js`): Extracts content from a target URL using `ateve.fetch`.

## Project Structure

```text
Deep_Reasearch_ai_agent/
├── .gitignore
├── README.md
└── backend/
    ├── .env.examples
    ├── graph.js
    ├── index.js
    ├── package.json
    ├── package-lock.json
    ├── config/
    │   ├── ateve.js
    │   └── llm.js
    └── tools/
        ├── fetchTool.js
        └── webSearchTools.js
```

## Prerequisites

- Node.js (v18+ recommended, ES Modules enabled via `"type": "module"`)
- A Google API key (`GOOGLE_API_KEY`)
- An Ateve API key (`ATEVE_API_KEY`)

## Setup & Running Locally

1. **Install dependencies**

   ```bash
   cd backend
   npm install
   ```

2. **Configure environment variables**

   Create a `.env` file inside `backend/` (refer to `backend/.env.examples`):

   ```env
   PORT=3000
   GOOGLE_API_KEY=your_google_api_key
   ATEVE_API_KEY=your_ateve_api_key
   ```

   > **Note:** `.env` files are excluded by `.gitignore` and should never be committed to version control.

3. **Start the development server**

   ```bash
   npm run dev
   ```

## API Endpoints

### Health Check

```http
GET /health
```

Response:

```json
{
  "message": "healthy"
}
```

### Chat / Research Query

```http
POST /chat
Content-Type: application/json

{
  "prompt": "Research the latest advancements in LangGraph agents"
}
```

Response:

```json
{
  "response": "..."
}
```
