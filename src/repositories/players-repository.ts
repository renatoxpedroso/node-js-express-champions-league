import fs from "fs";
import path from "path";
import { PlayerModel } from "../models/player-model";

const players: PlayerModel[] = JSON.parse(
  fs.readFileSync(path.join(__dirname, "players.json"), "utf-8")
);

export const getAllPlayers = async (): Promise<PlayerModel[]> => {
  return players;
};

export const getPlayerById = async (
  id: number
): Promise<PlayerModel | undefined> => {
  return players.find((player) => player.id === id);
};

export const createPlayer = async (
  player: Omit<PlayerModel, "id">
): Promise<PlayerModel> => {
  const newPlayer = { id: players.length + 1, ...player };
  players.push(newPlayer);
  return newPlayer;
};

export const updatePlayer = async (
  id: number,
  player: Partial<Omit<PlayerModel, "id">>
): Promise<PlayerModel | null> => {
  const index = players.findIndex((p) => p.id === id);
  if (index === -1) return null;
  players[index] = { ...players[index], ...player };
  return players[index];
};

export const deletePlayer = async (id: number): Promise<boolean> => {
  const index = players.findIndex((p) => p.id === id);
  if (index === -1) return false;
  players.splice(index, 1);
  return true;
};
