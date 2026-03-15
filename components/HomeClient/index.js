'use client';
import { useEffect, useState } from 'react';
import { Box, Typography, Grid, Card, CardContent } from '@mui/material';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import { Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend
);

export default function HomeClient() {
  const [data, setData] = useState(null);

  useEffect(() => {
    fetch('/api')
      .then((res) => res.json())
      .then((d) => setData(d))
      .catch((err) => console.error(err));
  }, []);

  if (!data) return <Typography>Loading...</Typography>;

  const teamsChartData = {
    labels: data.teamsStrength.map((t) => t.team),
    datasets: [
      {
        label: 'Members',
        data: data.teamsStrength.map((t) => t.members),
        backgroundColor: 'rgba(25, 118, 210, 0.7)',
      },
    ],
  };

  const teamsChartOptions = {
    responsive: true,
    plugins: {
      legend: { display: false },
      title: { display: true, text: 'Teams Strength', font: { size: 18 } },
    },
    scales: {
      y: { beginAtZero: true, stepSize: 2 },
    },
  };

  return (
    <Box>
      {/* Project Deliveries Cards */}
      <Typography variant="h5" sx={{ mb: 0 }}>
        Project Deliveries
      </Typography>
      <Grid container spacing={2}>
        {data.projectDeliveries.map((project, i) => (
          <Grid item xs={12} sm={6} md={4} key={i}>
            <Card
              sx={{
                backgroundColor:
                  project.status === 'Completed'
                    ? '#4caf50'
                    : project.status === 'On Time'
                      ? '#2196f3'
                      : '#f44336',
                color: '#fff',
              }}
            >
              <CardContent>
                <Typography variant="h6">{project.project}</Typography>
                <Typography variant="body1">{project.status}</Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>

      {/* Teams Strength Chart */}
      <Box>
        <Bar data={teamsChartData} options={teamsChartOptions} />
      </Box>
    </Box>
  );
}
