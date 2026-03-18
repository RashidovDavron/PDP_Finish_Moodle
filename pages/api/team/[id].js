// pages/api/teams/[id].js
import { teams } from '../../../data/getTeams.js';

export default function handler(req, res) {
  const {
    query: { id },
  } = req;

  const team = teams.find((t) => t.id === Number(id));

  if (!team) {
    return res.status(404).json({ message: 'Team not found' });
  }

  res.status(200).json(team);
}
