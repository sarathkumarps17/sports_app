import { Router, Request, Response } from 'express';
import { gameDetails } from '../data/mockData';
import { GameDetails as GameDetailsType } from '../../../shared';

const router: Router = Router();

// GET /games/:id - Returns detailed information about a single game
router.get('/:id', (req: Request, res: Response) => {
    const gameId = parseInt(req.params.id);

    if (isNaN(gameId)) {
        return res.status(400).json({
            error: 'Invalid game ID',
            message: 'Game ID must be a valid number'
        });
    }

    const game = gameDetails[gameId];

    if (!game) {
        return res.status(404).json({
            error: 'Game not found',
            message: `Game with ID ${gameId} does not exist`
        });
    }

    const response: GameDetailsType = {
        id: game.id,
        sport: game.sport,
        teams: game.teams,
        scores: game.scores,
        status: game.status,
        result: game.result
    };

    return res.json(response);
});

export default router;
