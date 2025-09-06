import { Router } from "express";
import * as PlayerController from "./controllers/players-controller";
import * as ClubController from "./controllers/clubs-controller";

const router = Router();

router.get("/players", PlayerController.getPlayers);
router.get("/players/:id", PlayerController.getPlayerById);
router.post("/players", PlayerController.createPlayer);
router.patch("/players/:id", PlayerController.updatePlayer);
router.delete("/players/:id", PlayerController.deletePlayer);

router.get("/clubs", ClubController.getAllClubs);
router.get("/clubs/:id", ClubController.getClubById);
router.post("/clubs", ClubController.createClub);
router.patch("/clubs/:id", ClubController.updateClub);
router.delete("/clubs/:id", ClubController.deleteClub);

export default router;
