import fs from "fs";
import path from "path";
import { ClubModel } from "../models/club-model";

const clubs: ClubModel[] = JSON.parse(
  fs.readFileSync(path.join(__dirname, "clubs.json"), "utf-8")
);

export const getAllClubs = async (): Promise<ClubModel[]> => {
  return clubs;
};

export const getClubById = async (
  id: number
): Promise<ClubModel | undefined> => {
  return clubs.find((club) => club.id === id);
};

export const createClub = async (
  club: Omit<ClubModel, "id">
): Promise<ClubModel> => {
  const newClub: ClubModel = {
    id: clubs.length + 1,
    ...club,
  };
  clubs.push(newClub);
  fs.writeFileSync(
    path.join(__dirname, "clubs.json"),
    JSON.stringify(clubs, null, 2)
  );
  return newClub;
};

export const updateClub = async (
  id: number,
  club: Partial<Omit<ClubModel, "id">>
): Promise<ClubModel | undefined> => {
  const index = clubs.findIndex((c) => c.id === id);
  if (index === -1) return undefined;

  clubs[index] = { ...clubs[index], ...club };
  fs.writeFileSync(
    path.join(__dirname, "clubs.json"),
    JSON.stringify(clubs, null, 2)
  );
  return clubs[index];
};

export const deleteClub = async (id: number): Promise<boolean> => {
  const index = clubs.findIndex((c) => c.id === id);
  if (index === -1) return false;

  clubs.splice(index, 1);
  fs.writeFileSync(
    path.join(__dirname, "clubs.json"),
    JSON.stringify(clubs, null, 2)
  );
  return true;
};
