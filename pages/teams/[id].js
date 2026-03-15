// pages/teams/[id].js
import {
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
} from '@mui/material';
import { teams } from '@/data/getTeams.js';

export async function getStaticPaths() {
  const paths = teams.map((team) => ({ params: { id: team.id.toString() } }));
  return { paths, fallback: false };
}

export async function getStaticProps({ params }) {
  const team = teams.find((t) => t.id === Number(params.id));
  return { props: { team } };
}

export default function TeamPage({ team }) {
  if (!team) return <Typography>Team not found</Typography>;

  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        {team.name}
      </Typography>
      <Typography variant="subtitle1" gutterBottom>
        Team Lead: {team.lead}
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>Role</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {team.members.map((member) => (
              <TableRow key={member.id}>
                <TableCell>{member.id}</TableCell>
                <TableCell>{member.name}</TableCell>
                <TableCell>{member.role}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
