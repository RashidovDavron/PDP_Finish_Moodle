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
} from '@mui/material';

const employees = [
  {
    id: 1,
    name: 'Ali Valiyev',
    position: 'Frontend Developer',
    team: 'Frontend Team',
  },
  {
    id: 2,
    name: 'Bekzod Karimov',
    position: 'Backend Developer',
    team: 'Backend Team',
  },
  {
    id: 3,
    name: 'Malika Rasulova',
    position: 'UI/UX Designer',
    team: 'Design Team',
  },
  { id: 4, name: 'Sardor Tursunov', position: 'QA Engineer', team: 'QA Team' },
];

const Employees = () => {
  return (
    <div style={{ padding: '20px' }}>
      <Typography variant="h4" gutterBottom>
        Employees
      </Typography>

      <TableContainer component={Paper}>
        <Table>
          <TableHead>
            <TableRow>
              <TableCell>
                <b>ID</b>
              </TableCell>
              <TableCell>
                <b>Name</b>
              </TableCell>
              <TableCell>
                <b>Position</b>
              </TableCell>
              <TableCell>
                <b>Team</b>
              </TableCell>
            </TableRow>
          </TableHead>

          <TableBody>
            {employees.map((emp) => (
              <TableRow key={emp.id}>
                <TableCell>{emp.id}</TableCell>
                <TableCell>{emp.name}</TableCell>
                <TableCell>{emp.position}</TableCell>
                <TableCell>{emp.team}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    </div>
  );
};

export default Employees;
