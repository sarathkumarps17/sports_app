export interface Sport {
    name: string;
}

export interface Game {
    id: number;
    title: string;
    status: 'live' | 'completed' | 'upcoming';
}

export interface GameDetails {
    id: number;
    sport: string;
    teams: string[];
    scores: Record<string, number>;
    status: 'live' | 'completed' | 'upcoming';
    result?: string;
}

export interface SportsResponse {
    sports: string[];
}

export interface GamesResponse {
    sport: string;
    games: Game[];
}
