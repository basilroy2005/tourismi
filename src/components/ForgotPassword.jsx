import React, { useState } from 'react';
import { Box, Button, TextField, Typography } from '@mui/material';
import { useNavigate } from 'react-router-dom';

const ForgotPassword = () => {
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    // Here you would call your backend API for password reset
    setMessage('If this email exists, a password reset link will be sent.');
    setTimeout(() => navigate('/login'), 2000);
  };

  return (
    <div style={{
      display: 'flex',
      justifyContent: 'center',
      alignItems: 'center',
      minHeight: '100vh',
      background: 'linear-gradient(120deg, #b3e5fc 0%, #4fc3f7 100%)',
      width: '100vw',
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}>
      <Box
        sx={{
          width: 380,
          padding: '40px 32px',
          backgroundColor: '#fff',
          borderRadius: '16px',
          boxShadow: '0 4px 18px rgba(0,0,0,0.10)',
          textAlign: 'center',
          border: '1.5px solid #b3e5fc',
        }}
      >
        <Typography variant="h4" gutterBottom align="center" sx={{ fontFamily: 'italian', fontWeight: 600, color: '#2d3748', letterSpacing: '-0.5px', marginBottom: '18px' }}>
          Forgot Password
        </Typography>
        <Typography variant="subtitle1" gutterBottom align="center" sx={{ color: '#718096', marginBottom: 3, fontSize: '15px' }}>
          Enter your email to receive a reset link
        </Typography>
        <form onSubmit={handleSubmit}>
          <TextField
            fullWidth
            label="Email address"
            variant="outlined"
            margin="normal"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            sx={{ marginBottom: '16px', '& .MuiOutlinedInput-root': { borderRadius: '8px' } }}
          />
          <Button type="submit" variant="contained" fullWidth sx={{
            marginTop: 2,
            backgroundColor: '#1976d2',
            '&:hover': { backgroundColor: '#1565c0' },
            fontWeight: 600,
            fontFamily: 'italian',
            borderRadius: '10px',
            padding: '12px',
            fontSize: '15px',
            boxShadow: 'none',
            textTransform: 'none',
          }}>
            Send Reset Link
          </Button>
        </form>
        {message && <Typography sx={{ mt: 2, color: 'green' }}>{message}</Typography>}
      </Box>
    </div>
  );
};

export default ForgotPassword;
