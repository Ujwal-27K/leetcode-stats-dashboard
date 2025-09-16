import React from 'react';
import { Box, CircularProgress, Typography, Paper } from '@mui/material';

const LoadingSpinner = ({ message = 'Fetching your LeetCode statistics...' }) => {
  return (
    <Paper elevation={2} sx={{ p: 4, textAlign: 'center', my: 4 }}>
      <Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2 }}>
        <CircularProgress size={48} thickness={4} />
        <Typography variant="body1" color="text.secondary">
          {message}
        </Typography>
        <Typography variant="caption" color="text.disabled">
          This may take a few seconds as we fetch all your solved problems...
        </Typography>
      </Box>
    </Paper>
  );
};

export default LoadingSpinner;