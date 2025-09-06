import { PlayerModel } from "../models/player-model";
import * as PlayerRepository from "../repositories/players-repository";
import * as HttpStatus from "../utils/http-helper";

export const getAllPlayersService = async () => {
  let response = null;

  const data = await PlayerRepository.getAllPlayers();

  if (!data || data.length === 0) {
    response = HttpStatus.noContent();
  } else {
    response = HttpStatus.ok(data);
  }

  return response;
};

export const getPlayerByIdService = async (id: number) => {
  let response = null;

  const data = await PlayerRepository.getPlayerById(id);

  if (!data) {
    response = HttpStatus.noContent();
  } else {
    response = HttpStatus.ok(data);
  }

  return response;
};

export const createPlayerService = async (player: Omit<PlayerModel, "id">) => {
  let response = null;

  const data = await PlayerRepository.createPlayer(player);

  if (!data) {
    response = HttpStatus.noContent();
  } else {
    response = HttpStatus.ok(data);
  }

  return response;
};

export const updatePlayerService = async (
  id: number,
  player: Partial<Omit<PlayerModel, "id">>
) => {
  let response = null;

  const data = await PlayerRepository.updatePlayer(id, player);

  if (!data) {
    response = HttpStatus.noContent();
  } else {
    response = HttpStatus.ok(data);
  }

  return response;
};

export const deletePlayerService = async (id: number) => {
  let response = null;

  const data = await PlayerRepository.deletePlayer(id);

  if (!data) {
    response = HttpStatus.noContent();
  } else {
    response = HttpStatus.ok(data);
  }

  return response;
};
