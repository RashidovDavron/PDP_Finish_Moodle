// pages/teams.js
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
import Link from 'next/link';

export async function getStaticProps() {
  const res = await fetch('http://localhost:3000/api/teams');
  const teams = await res.json();

  return {
    props: { teams },
  };
}

export default function TeamsPage({ teams }) {
  return (
    <div style={{ padding: 20 }}>
      <Typography variant="h4" gutterBottom>
        Teams
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>ID</TableCell>
              <TableCell>Team Name</TableCell>
              <TableCell>Lead</TableCell>
              <TableCell>Members</TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {teams.map((team) => (
              <TableRow key={team.id} hover>
                <TableCell>{team.id}</TableCell>
                <TableCell>
                  <Link href={`/teams/${team.id}`}>{team.name}</Link>
                </TableCell>
                <TableCell>{team.lead}</TableCell>
                <TableCell>{team.members.length}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
}
