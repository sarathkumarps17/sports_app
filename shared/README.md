# Shared Types

This package contains shared TypeScript interfaces and types used across the Sports API application (both frontend and backend).

## Installation

The shared types are automatically available when importing from the shared directory:

```typescript
import { Game, GameDetails, SportsResponse, GamesResponse } from "../shared";
```

## Available Types

### Core Interfaces

#### `Sport`

Represents a sport entity.

```typescript
interface Sport {
  name: string;
}
```

#### `Game`

Represents a game with basic information.

```typescript
interface Game {
  id: number;
  title: string;
  status: "live" | "completed" | "upcoming";
}
```

#### `GameDetails`

Represents detailed information about a specific game.

```typescript
interface GameDetails {
  id: number;
  sport: string;
  teams: string[];
  scores: Record<string, number>;
  status: "live" | "completed" | "upcoming";
  result?: string;
}
```

### API Response Types

#### `SportsResponse`

Response format for the `/api/sports` endpoint.

```typescript
interface SportsResponse {
  sports: string[];
}
```

**Example Response:**

```json
{
  "sports": ["cricket", "football", "tennis"]
}
```

#### `GamesResponse`

Response format for the `/api/sports/:name/games` endpoint.

```typescript
interface GamesResponse {
  sport: string;
  games: Game[];
}
```

**Example Response:**

```json
{
  "sport": "cricket",
  "games": [
    { "id": 1, "title": "India vs Australia", "status": "live" },
    { "id": 2, "title": "England vs Pakistan", "status": "upcoming" }
  ]
}
```

## Usage Examples

### Frontend Usage

```typescript
import { Game, GameDetails, SportsResponse, GamesResponse } from "../shared";

// Fetch sports list
const fetchSports = async (): Promise<SportsResponse> => {
  const response = await fetch("/api/sports");
  return response.json();
};

// Fetch games for a sport
const fetchGames = async (sportName: string): Promise<GamesResponse> => {
  const response = await fetch(`/api/sports/${sportName}/games`);
  return response.json();
};

// Fetch game details
const fetchGameDetails = async (gameId: number): Promise<GameDetails> => {
  const response = await fetch(`/api/games/${gameId}`);
  return response.json();
};

// Type-safe component props
interface GameCardProps {
  game: Game;
  onGameClick: (gameId: number) => void;
}

const GameCard: React.FC<GameCardProps> = ({ game, onGameClick }) => {
  return (
    <div onClick={() => onGameClick(game.id)}>
      <h3>{game.title}</h3>
      <span className={`status ${game.status}`}>{game.status}</span>
    </div>
  );
};
```

### Backend Usage

```typescript
import { GameDetails, SportsResponse, GamesResponse } from "../../../shared";

// Type-safe route handlers
app.get("/api/sports", (req, res) => {
  const response: SportsResponse = {
    sports: ["cricket", "football", "tennis"],
  };
  res.json(response);
});

app.get("/api/games/:id", (req, res) => {
  const gameId = parseInt(req.params.id);
  const game: GameDetails = gameDetails[gameId];

  if (!game) {
    return res.status(404).json({ error: "Game not found" });
  }

  res.json(game);
});
```

## Status Values

The `status` field can have one of three values:

- **`'live'`**: Game is currently in progress
- **`'completed'`**: Game has finished
- **`'upcoming'`**: Game is scheduled but not yet started

## Score Format

Scores are represented as a `Record<string, number>` where:

- **Key**: Team name (string)
- **Value**: Team's score (number)

Example:

```typescript
scores: {
  "India": 250,
  "Australia": 245
}
```

## Result Format

The `result` field is optional and contains a human-readable description of the game outcome:

- **Completed games**: "India won by 5 runs", "Arsenal won 3-1"
- **Live/Upcoming games**: `undefined`

## Type Safety Benefits

Using these shared types ensures:

1. **Consistency**: Same data structures across frontend and backend
2. **Type Safety**: Compile-time error checking
3. **IntelliSense**: Auto-completion and documentation in IDEs
4. **Refactoring Safety**: Changes to types are automatically reflected everywhere
5. **API Contract**: Clear definition of expected data formats

## Development

To modify these types:

1. Update the interfaces in `types/index.ts`
2. Both frontend and backend will automatically get the new types
3. TypeScript will show errors where code needs to be updated
4. Test both frontend and backend to ensure compatibility

## Build

To build the shared types package:

```bash
cd shared
npm run build
```

This generates compiled JavaScript and TypeScript declaration files in the `dist/` directory.
