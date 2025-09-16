import React from 'react';
import { Alert, AlertTitle, Button, Box } from '@mui/material';
import RefreshIcon from '@mui/icons-material/Refresh';

const ErrorAlert = ({ message, onRetry }) => {
  const getErrorDetails = (errorMessage) => {
    if (errorMessage.includes('User not found') || errorMessage.includes('404')) {
      return {
        title: 'User Not Found',
        description: 'The username you entered does not exist on LeetCode. Please check the spelling and try again.',
        severity: 'warning',
      };
    }
    
    if (errorMessage.includes('rate limit') || errorMessage.includes('429')) {
      return {
        title: 'Rate Limit Exceeded',
        description: 'Too many requests. Please wait a moment before trying again.',
        severity: 'warning',
      };
    }
    
    if (errorMessage.includes('network') || errorMessage.includes('fetch')) {
      return {
        title: 'Network Error',
        description: 'Unable to connect to LeetCode servers. Please check your internet connection.',
        severity: 'error',
      };
    }
    
    return {
      title: 'Something went wrong',
      description: errorMessage || 'An unexpected error occurred. Please try again.',
      severity: 'error',
    };
  };

  const { title, description, severity } = getErrorDetails(message);

  return (
    <Alert 
      severity={severity} 
      sx={{ my: 2 }}
      action={
        onRetry && (
          <Button
            color="inherit"
            size="small"
            startIcon={<RefreshIcon />}
            onClick={onRetry}
          >
            Retry
          </Button>
        )
      }
    >
      <AlertTitle>{title}</AlertTitle>
      {description}
    </Alert>
  );
};

export default ErrorAlert;