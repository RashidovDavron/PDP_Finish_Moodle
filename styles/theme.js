// theme.js
import { createTheme } from '@mui/material';
import { orange } from '@mui/material/colors';

const theme = createTheme({
  palette: {
    primary: {
      main: '#6a57e6',
    },
  },
  status: {
    danger: orange[500],
  },
});

export default theme;
