interface PlayerModel {
  id: number;
  name: string;
  team: string;
  position: string;
  stats: {
    games: number;
    goals: number;
    assists: number;
  };
}
export { PlayerModel };
