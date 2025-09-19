import { Router, Request, Response } from 'express';
import { sports, gamesBySport } from '../data/mockData';
import { SportsResponse, GamesResponse } from '../../../shared';

const router: Router = Router();

// GET /sports - Returns list of available sports
router.get('/', (req: Request, res: Response) => {
    const response: SportsResponse = {
        sports: sports
    };
    return res.json(response);
});

// GET /sports/:name/games - Returns games for a specific sport
router.get('/:name/games', (req: Request, res: Response) => {
    const sportName = req.params.name.toLowerCase();

    if (!sports.includes(sportName)) {
        return res.status(404).json({
            error: 'Sport not found',
            message: `Sport '${sportName}' is not available. Available sports: ${sports.join(', ')}`
        });
    }

    const games = gamesBySport[sportName as keyof typeof gamesBySport] || [];

    const response: GamesResponse = {
        sport: sportName,
        games: games
    };

    return res.json(response);
});

export default router;
