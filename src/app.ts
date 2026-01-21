import express, { Express, Request, Response } from "express";
import { getAllPlayers, getPlayerById, calculateRating } from "./services/playerService";

const app: Express = express();

app.get("/api/v1/health", (req: Request, res: Response) => {
  res.json({
    status: "ok",
    uptime: process.uptime(),
    timestamp: new Date().toISOString(),
    version: "1.0.0"
  });
});

app.get("/api/v1/players", (req: Request, res: Response) => {
  const players = getAllPlayers();
  res.json({
    count: players.length,
    players
  });
});

app.get("/api/v1/players/:id", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const player = getPlayerById(id);

  if (!player) {
    return res.status(404).json({ message: "Player not found" });
  }

  res.json(player);
});

app.get("/api/v1/players/:id/rating", (req: Request, res: Response) => {
  const id = Number(req.params.id);
  const player = getPlayerById(id);

  if (!player) {
    return res.status(404).json({ message: "Player not found" });
  }

  res.json({
    playerId: player.id,
    name: player.name,
    rating: calculateRating(player),
    gamesPlayed: player.wins + player.losses
  });
});

export default app;
