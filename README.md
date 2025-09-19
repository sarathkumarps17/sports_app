# Sports API Project

A full-stack sports management application with Express.js backend and shared TypeScript types for frontend integration.

## Features

- **TypeScript Support**: Full TypeScript configuration with strict type checking
- **REST API Endpoints**: Complete CRUD operations for sports and games
- **Shared Types**: Reusable TypeScript interfaces for frontend and backend
- **Mock Data**: Hardcoded data for testing and development
- **Error Handling**: Comprehensive error handling and validation
- **CORS Support**: Cross-origin resource sharing enabled

## API Endpoints

### Sports

- `GET /api/sports` - Get list of available sports
- `GET /api/sports/:name/games` - Get games for a specific sport

### Games

- `GET /api/games/:id` - Get detailed information about a specific game

### Utility

- `GET /api/health` - Health check endpoint
- `GET /api/help` - Comprehensive API documentation
- `GET /` - API overview and available endpoints

## Project Structure

```
├── server/                      # Express.js backend
│   ├── src/
│   │   ├── data/
│   │   │   └── mockData.ts      # Hardcoded mock data
│   │   ├── routes/
│   │   │   ├── index.ts         # Main router
│   │   │   ├── sports.ts        # Sports-related routes
│   │   │   └── games.ts         # Games-related routes
│   │   └── index.ts             # Main entry point
│   ├── dist/                    # Compiled JavaScript (generated)
│   ├── package.json             # Dependencies and scripts
│   ├── tsconfig.json           # TypeScript configuration
│   └── README.md               # Server documentation
├── shared/                      # Shared TypeScript types
│   ├── types/
│   │   └── index.ts             # TypeScript interfaces
│   ├── index.ts                 # Main export file
│   ├── package.json             # Package configuration
│   ├── tsconfig.json           # TypeScript configuration
│   └── README.md               # Types documentation
└── client/                      # Frontend application (to be created)
```

## Setup and Installation

### Backend (Server)

1. **Install dependencies**:

   ```bash
   cd server
   npm install
   ```

2. **Development mode** (with hot reload):

   ```bash
   npm run dev
   ```

3. **Build for production**:

   ```bash
   npm run build
   ```

4. **Start production server**:
   ```bash
   npm start
   ```

### Shared Types

The shared types are automatically available to both frontend and backend. To build the shared package:

```bash
cd shared
npm run build
```

### Frontend Integration

To use the shared types in your frontend application:

```typescript
import { Game, GameDetails, SportsResponse, GamesResponse } from "../shared";

// Example usage in React components
const [games, setGames] = useState<Game[]>([]);
const [gameDetails, setGameDetails] = useState<GameDetails | null>(null);
```

For detailed type documentation, see [shared/README.md](./shared/README.md).

## API Documentation

### Interactive Help Route

The API includes a comprehensive help endpoint that provides detailed documentation:

```bash
# Get complete API documentation
curl http://localhost:8080/api/help
```

The help route provides:

- **Complete endpoint documentation** with methods, URLs, and parameters
- **Request/response examples** with actual data structures
- **Data type definitions** for all interfaces
- **HTTP status codes** and error handling
- **cURL examples** for testing all endpoints
- **Parameter descriptions** with types and validation rules

### Quick API Overview

```bash
# Get API overview
curl http://localhost:8080/
```

## Example API Responses

### GET /api/sports

```json
{
  "sports": ["cricket", "football", "tennis"]
}
```

### GET /api/sports/cricket/games

```json
{
  "sport": "cricket",
  "games": [
    { "id": 1, "title": "India vs Australia", "status": "live" },
    { "id": 2, "title": "England vs Pakistan", "status": "upcoming" }
  ]
}
```

### GET /api/games/1

```json
{
  "id": 1,
  "sport": "cricket",
  "teams": ["India", "Australia"],
  "scores": { "India": 250, "Australia": 245 },
  "status": "live",
  "result": null
}
```

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Compile TypeScript to JavaScript
- `npm start` - Start production server
- `npm run clean` - Remove compiled files

## Technologies Used

- **Express.js** - Web framework
- **TypeScript** - Type-safe JavaScript
- **ts-node** - TypeScript execution for development
- **nodemon** - Development server with hot reload
- **CORS** - Cross-origin resource sharing

## Development

The server runs on port 3000 by default. You can change this by setting the `PORT` environment variable.

```bash
PORT=8080 npm run dev
```
