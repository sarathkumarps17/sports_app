import { GameDetails } from '../../../shared';

// Mock data for sports
export const sports = ['cricket', 'football', 'tennis'];

// Mock data for games by sport
export const gamesBySport = {
    cricket: [
        { id: 1, title: 'India vs Australia', status: 'live' as const },
        { id: 2, title: 'England vs Pakistan', status: 'upcoming' as const },
        { id: 3, title: 'South Africa vs New Zealand', status: 'completed' as const },
        { id: 4, title: 'West Indies vs Bangladesh', status: 'upcoming' as const }
    ],
    football: [
        { id: 5, title: 'Manchester United vs Liverpool', status: 'live' as const },
        { id: 6, title: 'Barcelona vs Real Madrid', status: 'upcoming' as const },
        { id: 7, title: 'Arsenal vs Chelsea', status: 'completed' as const },
        { id: 8, title: 'PSG vs Bayern Munich', status: 'upcoming' as const }
    ],
    tennis: [
        { id: 9, title: 'Djokovic vs Nadal', status: 'live' as const },
        { id: 10, title: 'Federer vs Murray', status: 'upcoming' as const },
        { id: 11, title: 'Serena vs Venus', status: 'completed' as const },
        { id: 12, title: 'Medvedev vs Zverev', status: 'upcoming' as const }
    ]
};

// Mock data for detailed game information
export const gameDetails: Record<number, GameDetails> = {
    1: {
        id: 1,
        sport: 'cricket',
        teams: ['India', 'Australia'],
        scores: { 'India': 250, 'Australia': 245 },
        status: 'live',
        result: undefined
    },
    2: {
        id: 2,
        sport: 'cricket',
        teams: ['England', 'Pakistan'],
        scores: { 'England': 0, 'Pakistan': 0 },
        status: 'upcoming',
        result: undefined
    },
    3: {
        id: 3,
        sport: 'cricket',
        teams: ['South Africa', 'New Zealand'],
        scores: { 'South Africa': 320, 'New Zealand': 315 },
        status: 'completed',
        result: 'South Africa won by 5 runs'
    },
    4: {
        id: 4,
        sport: 'cricket',
        teams: ['West Indies', 'Bangladesh'],
        scores: { 'West Indies': 0, 'Bangladesh': 0 },
        status: 'upcoming',
        result: undefined
    },
    5: {
        id: 5,
        sport: 'football',
        teams: ['Manchester United', 'Liverpool'],
        scores: { 'Manchester United': 2, 'Liverpool': 1 },
        status: 'live',
        result: undefined
    },
    6: {
        id: 6,
        sport: 'football',
        teams: ['Barcelona', 'Real Madrid'],
        scores: { 'Barcelona': 0, 'Real Madrid': 0 },
        status: 'upcoming',
        result: undefined
    },
    7: {
        id: 7,
        sport: 'football',
        teams: ['Arsenal', 'Chelsea'],
        scores: { 'Arsenal': 3, 'Chelsea': 1 },
        status: 'completed',
        result: 'Arsenal won 3-1'
    },
    8: {
        id: 8,
        sport: 'football',
        teams: ['PSG', 'Bayern Munich'],
        scores: { 'PSG': 0, 'Bayern Munich': 0 },
        status: 'upcoming',
        result: undefined
    },
    9: {
        id: 9,
        sport: 'tennis',
        teams: ['Djokovic', 'Nadal'],
        scores: { 'Djokovic': 2, 'Nadal': 1 },
        status: 'live',
        result: undefined
    },
    10: {
        id: 10,
        sport: 'tennis',
        teams: ['Federer', 'Murray'],
        scores: { 'Federer': 0, 'Murray': 0 },
        status: 'upcoming',
        result: undefined
    },
    11: {
        id: 11,
        sport: 'tennis',
        teams: ['Serena', 'Venus'],
        scores: { 'Serena': 2, 'Venus': 0 },
        status: 'completed',
        result: 'Serena won 2-0'
    },
    12: {
        id: 12,
        sport: 'tennis',
        teams: ['Medvedev', 'Zverev'],
        scores: { 'Medvedev': 0, 'Zverev': 0 },
        status: 'upcoming',
        result: undefined
    }
};
