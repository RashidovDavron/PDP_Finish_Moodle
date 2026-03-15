// pages/api/teams.js
import { teams } from '../../data/getTeams';

export default function handler(req, res) {
  res.status(200).json(teams);
}
