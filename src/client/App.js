import React, { useState } from 'react';
import { ThemeProvider, createTheme } from '@mui/material/styles';
import { CssBaseline, Container, Box, AppBar, Toolbar, Typography } from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import UsernameForm from './components/UsernameForm';
import StatsTable from './components/StatsTable';
import LoadingSpinner from './components/LoadingSpinner';
import ErrorAlert from './components/ErrorAlert';
import { fetchUserStats } from './services/api';

const theme = createTheme({
  palette: {
    mode: 'light',
    primary: {
      main: '#1976d2',
      light: '#42a5f5',
      dark: '#1565c0',
    },
    secondary: {
      main: '#dc004e',
    },
    success: {
      main: '#2e7d32',
    },
    warning: {
      main: '#ed6c02',
    },
    error: {
      main: '#d32f2f',
    },
  },
  typography: {
    fontFamily: '"Roboto", "Helvetica", "Arial", sans-serif',
    h4: {
      fontWeight: 600,
    },
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
        },
      },
    },
  },
});

function App() {
  const [username, setUsername] = useState('');
  const [statsData, setStatsData] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleUsernameSubmit = async (inputUsername) => {
    setLoading(true);
    setError(null);
    setUsername(inputUsername);

    try {
      const data = await fetchUserStats(inputUsername);
      setStatsData(data);
    } catch (err) {
      setError(err.message || 'Failed to fetch user statistics');
    } finally {
      setLoading(false);
    }
  };

  const handleRetry = () => {
    if (username) {
      handleUsernameSubmit(username);
    }
  };

  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar position="static" elevation={2}>
        <Toolbar>
          <CodeIcon sx={{ mr: 2 }} />
          <Typography variant="h6" component="div" sx={{ flexGrow: 1 }}>
            LeetCode Stats Dashboard
          </Typography>
        </Toolbar>
      </AppBar>

      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Box sx={{ mb: 4 }}>
          <Typography variant="h4" component="h1" gutterBottom align="center">
            Track Your Coding Progress
          </Typography>
          <Typography variant="body1" color="text.secondary" align="center" sx={{ mb: 4 }}>
            Enter your LeetCode username to view your solved problems, statistics, and export your progress.
          </Typography>
        </Box>

        <UsernameForm onSubmit={handleUsernameSubmit} loading={loading} />

        {loading && <LoadingSpinner />}

        {error && <ErrorAlert message={error} onRetry={handleRetry} />}

        {!loading && !error && statsData.length > 0 && (
          <StatsTable data={statsData} username={username} />
        )}
      </Container>
    </ThemeProvider>
  );
}

export default App;
