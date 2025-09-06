import { Request, Response } from "express";
import * as PlayerService from "../services/players-service";

export const getPlayers = async (req: Request, res: Response) => {
  const httpResponse = await PlayerService.getAllPlayersService();
  res.status(httpResponse.status).json(httpResponse.body);
};

export const getPlayerById = async (req: Request, res: Response) => {
  const httpResponse = await PlayerService.getPlayerByIdService(
    Number(req.params.id)
  );
  res.status(httpResponse.status).json(httpResponse.body);
};

export const createPlayer = async (req: Request, res: Response) => {
  const httpResponse = await PlayerService.createPlayerService(req.body);
  res.status(httpResponse.status).json(httpResponse.body);
};

export const updatePlayer = async (req: Request, res: Response) => {
  const httpResponse = await PlayerService.updatePlayerService(
    Number(req.params.id),
    req.body
  );
  res.status(httpResponse.status).json(httpResponse.body);
};

export const deletePlayer = async (req: Request, res: Response) => {
  const httpResponse = await PlayerService.deletePlayerService(
    Number(req.params.id)
  );
  res.status(httpResponse.status).json(httpResponse.body);
};
