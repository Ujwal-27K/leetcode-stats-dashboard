import React, { useState } from 'react';
import { Box, TextField, Button, Paper } from '@mui/material';
import { LoadingButton } from '@mui/lab';
import SendIcon from '@mui/icons-material/Send';

const UsernameForm = ({ onSubmit, loading }) => {
  const [username, setUsername] = useState('');
  const [error, setError] = useState('');

  const validateUsername = (value) => {
    if (!value.trim()) {
      return 'Username is required';
    }
    if (!/^[a-zA-Z0-9_-]+$/.test(value)) {
      return 'Username can only contain letters, numbers, underscores, and hyphens';
    }
    if (value.length < 2 || value.length > 20) {
      return 'Username must be between 2 and 20 characters';
    }
    return '';
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationError = validateUsername(username);
    
    if (validationError) {
      setError(validationError);
      return;
    }

    setError('');
    onSubmit(username.trim());
  };

  const handleUsernameChange = (e) => {
    const value = e.target.value;
    setUsername(value);
    if (error && value.trim()) {
      setError('');
    }
  };

  return (
    <Paper elevation={3} sx={{ p: 3, mb: 4 }}>
      <Box component="form" onSubmit={handleSubmit}>
        <Box sx={{ display: 'flex', gap: 2, alignItems: 'flex-start' }}>
          <TextField
            fullWidth
            label="LeetCode Username"
            variant="outlined"
            value={username}
            onChange={handleUsernameChange}
            error={!!error}
            helperText={error || 'Enter your LeetCode username (e.g., john_doe)'}
            disabled={loading}
            autoComplete="username"
            placeholder="Enter username..."
          />
          <LoadingButton
            type="submit"
            variant="contained"
            loading={loading}
            loadingPosition="end"
            endIcon={<SendIcon />}
            sx={{ minWidth: 120, height: 56 }}
            disabled={!username.trim()}
          >
            Fetch Stats
          </LoadingButton>
        </Box>
      </Box>
    </Paper>
  );
};

export default UsernameForm;
