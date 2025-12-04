import { createTheme } from '@mui/material/styles';

export const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      400: '#42a5f5',
      500: '#1976d2',
    },
    grey: {
      100: '#ffffff',
    },
    greenAccent: {
      500: '#4caf50',
    },
  },
});