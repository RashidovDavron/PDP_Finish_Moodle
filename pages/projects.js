import React from 'react';
import {
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  Typography,
  Chip,
} from '@mui/material';

const projects = [
  { id: 1, name: 'Company Website', team: 'Frontend Team', status: 'Active' },
  {
    id: 2,
    name: 'Mobile App API',
    team: 'Backend Team',
    status: 'In Progress',
  },
  { id: 3, name: 'UI Redesign', team: 'Design Team', status: 'Completed' },
  { id: 4, name: 'Automation Testing', team: 'QA Team', status: 'Active' },
];

const Projects = () => {
  const getStatusColor = (status) => {
    switch (status) {
      case 'Active':
        return 'success';
      case 'In Progress':
        return 'warning';
      case 'Completed':
        return 'primary';
      default:
        return 'default';
    }
  };

  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>
        Projects
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <b>ID</b>
              </TableCell>
              <TableCell>
                <b>Project Name</b>
              </TableCell>
              <TableCell>
                <b>Team</b>
              </TableCell>
              <TableCell>
                <b>Status</b>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {projects.map((project) => (
              <TableRow key={project.id}>
                <TableCell>{project.id}</TableCell>
                <TableCell>{project.name}</TableCell>
                <TableCell>{project.team}</TableCell>
                <TableCell>
                  <Chip
                    label={project.status}
                    color={getStatusColor(project.status)}
                    size="small"
                  />
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Projects;
