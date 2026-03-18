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
import Layout from '@/components/Layout';
import { teams } from '@/data/getTeams.js'; // <-- server-side import

export async function getServerSideProps({ params }) {
  const team = teams.find((t) => t.id === Number(params.id));

  if (!team) {
    return { notFound: true };
  }

  return { props: { team } };
}

export default function TeamPage({ team }) {
  return (
    <Layout>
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
    </Layout>
  );
}
