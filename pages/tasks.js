import { Box, Typography, Paper } from '@mui/material';

export default function Tasks() {
  return (
    <Box>
      <Paper
        elevation={2}
        sx={{
          p: 5,
          textAlign: 'center',
          borderRadius: 3,
        }}
      >
        <Typography variant="h4" gutterBottom>
          Tasks
        </Typography>

        <Typography variant="body1" color="text.secondary">
          This section will be activated soon.
        </Typography>
      </Paper>
    </Box>
  );
}
