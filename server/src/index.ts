import express from 'express';
import cors from 'cors';
import routes from './routes';

const app: express.Application = express();
const PORT = process.env.PORT || 8080;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Routes
app.use('/api', routes);

// Root endpoint
app.get('/', (req, res) => {
    res.json({
        message: 'Welcome to Sports API Server',
        version: '1.0.0',
        endpoints: {
            sports: '/api/sports',
            gamesBySport: '/api/sports/:name/games',
            gameDetails: '/api/games/:id',
            health: '/api/health',
            help: '/api/help'
        }
    });
});

// Help endpoint with comprehensive API documentation
app.get('/api/help', (req, res) => {
    res.json({
        title: 'Sports API Documentation',
        version: '1.0.0',
        description: 'A comprehensive API for managing sports data and games',
        baseUrl: `http://localhost:${PORT}/api`,
        endpoints: {
            sports: {
                'GET /sports': {
                    description: 'Get list of available sports',
                    method: 'GET',
                    url: '/api/sports',
                    response: {
                        sports: ['cricket', 'football', 'tennis']
                    },
                    example: 'curl http://localhost:8080/api/sports'
                },
                'GET /sports/:name/games': {
                    description: 'Get games for a specific sport',
                    method: 'GET',
                    url: '/api/sports/{sportName}/games',
                    parameters: {
                        sportName: {
                            type: 'string',
                            required: true,
                            description: 'Name of the sport (cricket, football, tennis)',
                            example: 'cricket'
                        }
                    },
                    response: {
                        sport: 'cricket',
                        games: [
                            { id: 1, title: 'India vs Australia', status: 'live' },
                            { id: 2, title: 'England vs Pakistan', status: 'upcoming' }
                        ]
                    },
                    example: 'curl http://localhost:8080/api/sports/cricket/games'
                }
            },
            games: {
                'GET /games/:id': {
                    description: 'Get detailed information about a specific game',
                    method: 'GET',
                    url: '/api/games/{gameId}',
                    parameters: {
                        gameId: {
                            type: 'number',
                            required: true,
                            description: 'Unique identifier of the game',
                            example: 1
                        }
                    },
                    response: {
                        id: 1,
                        sport: 'cricket',
                        teams: ['India', 'Australia'],
                        scores: { 'India': 250, 'Australia': 245 },
                        status: 'live',
                        result: null
                    },
                    example: 'curl http://localhost:8080/api/games/1'
                }
            },
            utility: {
                'GET /health': {
                    description: 'Health check endpoint',
                    method: 'GET',
                    url: '/api/health',
                    response: {
                        status: 'OK',
                        message: 'Sports API server is running',
                        timestamp: '2024-01-01T00:00:00.000Z'
                    },
                    example: 'curl http://localhost:8080/api/health'
                },
                'GET /help': {
                    description: 'API documentation (this endpoint)',
                    method: 'GET',
                    url: '/api/help',
                    example: 'curl http://localhost:8080/api/help'
                }
            }
        },
        dataTypes: {
            Game: {
                id: 'number',
                title: 'string',
                status: "'live' | 'completed' | 'upcoming'"
            },
            GameDetails: {
                id: 'number',
                sport: 'string',
                teams: 'string[]',
                scores: 'Record<string, number>',
                status: "'live' | 'completed' | 'upcoming'",
                result: 'string | undefined'
            },
            SportsResponse: {
                sports: 'string[]'
            },
            GamesResponse: {
                sport: 'string',
                games: 'Game[]'
            }
        },
        statusCodes: {
            200: 'Success',
            400: 'Bad Request - Invalid parameters',
            404: 'Not Found - Resource not found',
            500: 'Internal Server Error'
        },
        examples: {
            'Get all sports': 'curl http://localhost:8080/api/sports',
            'Get cricket games': 'curl http://localhost:8080/api/sports/cricket/games',
            'Get game details': 'curl http://localhost:8080/api/games/1',
            'Health check': 'curl http://localhost:8080/api/health'
        }
    });
});

// 404 handler
app.use('*', (req, res) => {
    res.status(404).json({
        error: 'Not Found',
        message: `Route ${req.originalUrl} not found`
    });
});

// Error handler
app.use((err: Error, req: express.Request, res: express.Response, next: express.NextFunction) => {
    console.error('Error:', err.message);
    res.status(500).json({
        error: 'Internal Server Error',
        message: 'Something went wrong on the server'
    });
});

// Start server
app.listen(PORT, () => {
    console.log(`🚀 Sports API Server is running on port ${PORT}`);
    console.log(`📡 API endpoints available at http://localhost:${PORT}/api`);
    console.log(`🏠 Home page: http://localhost:${PORT}`);
});

export default app;
