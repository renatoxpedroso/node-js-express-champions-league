import { Request, Response } from "express";
import * as ClubService from "../services/clubs-service";

export const getAllClubs = async (req: Request, res: Response) => {
  const result = await ClubService.getAllClubsService();
  res.status(result.status).json(result.body);
};

export const getClubById = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await ClubService.getClubByIdService(Number(id));
  res.status(result.status).json(result.body);
};

export const createClub = async (req: Request, res: Response) => {
  const clubData = req.body;
  const result = await ClubService.createClubService(clubData);
  res.status(result.status).json(result.body);
};

export const updateClub = async (req: Request, res: Response) => {
  const { id } = req.params;
  const clubData = req.body;
  const result = await ClubService.updateClubService(Number(id), clubData);
  res.status(result.status).json(result.body);
};

export const deleteClub = async (req: Request, res: Response) => {
  const { id } = req.params;
  const result = await ClubService.deleteClubService(Number(id));
  res.status(result.status).json(result.body);
};
