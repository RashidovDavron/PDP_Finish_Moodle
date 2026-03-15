import { Typography, Box } from '@mui/material';

export default function NotFound() {
  return (
    <Box
      sx={{
        height: '80vh',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <Typography variant="h2">404</Typography>

      <Typography variant="h5">Page Not Found</Typography>
    </Box>
  );
}
