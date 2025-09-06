import { ClubModel } from "../models/club-model";
import * as ClubRepository from "../repositories/clubs-repository";
import * as HttpStatus from "../utils/http-helper";

export const getAllClubsService = async () => {
  let response = null;
  const data = await ClubRepository.getAllClubs();

  if (!data || data.length === 0) {
    response = HttpStatus.noContent();
  } else {
    response = HttpStatus.ok(data);
  }

  return response;
};

export const getClubByIdService = async (id: number) => {
  let response = null;
  const data = await ClubRepository.getClubById(id);

  if (!data) {
    response = HttpStatus.noContent();
  } else {
    response = HttpStatus.ok(data);
  }

  return response;
};

export const createClubService = async (club: Omit<ClubModel, "id">) => {
  let response = null;
  const data = await ClubRepository.createClub(club);

  if (!data) {
    response = HttpStatus.noContent();
  } else {
    response = HttpStatus.ok(data);
  }

  return response;
};

export const updateClubService = async (
  id: number,
  club: Partial<Omit<ClubModel, "id">>
) => {
  let response = null;
  const data = await ClubRepository.updateClub(id, club);

  if (!data) {
    response = HttpStatus.noContent();
  } else {
    response = HttpStatus.ok(data);
  }
  return response;
};

export const deleteClubService = async (id: number) => {
  let response = null;
  const data = await ClubRepository.deleteClub(id);
  if (!data) {
    response = HttpStatus.noContent();
  } else {
    response = HttpStatus.ok(data);
  }
  return response;
};
