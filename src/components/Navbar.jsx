import React from 'react';
import { AppBar, Toolbar, Button, Typography } from '@mui/material';
import { Link, useNavigate } from 'react-router-dom';

const Navbar = () => {
  const navigate = useNavigate();
  const isLoggedIn = Boolean(localStorage.getItem('user'));

  const handleLogout = () => {
    localStorage.removeItem('user');
    sessionStorage.removeItem('role');
    navigate('/login');
  };

  return (
    <AppBar position="static" sx={{ background: '#4fc3f7', width: '100vw', left: 0, right: 0, boxShadow: '0 2px 8px rgba(0,0,0,0.08)' }}>
      <Toolbar style={{ display: 'flex', justifyContent: 'space-between', width: '100%', minWidth: 0, paddingLeft: 24, paddingRight: 24 }}>
        <Typography variant="h6" component={Link} to="/" style={{ color: 'inherit', textDecoration: 'none' }}>
          Home
        </Typography>
        <div style={{ flex: 1, display: 'flex', justifyContent: 'center' }}>
          {isLoggedIn && (
            <Button color="inherit" onClick={handleLogout} sx={{ marginLeft: '10vw' }}>
              Logout
            </Button>
          )}
        </div>
        <div style={{ marginRight: '32px' }}>
          {!isLoggedIn && (
            <>
              <Button color="inherit" component={Link} to="/login" style={{ marginRight: 8 }}>
                Login
              </Button>
              <Button color="inherit" component={Link} to="/signup">
                Signup
              </Button>
            </>
          )}
        </div>
      </Toolbar>
    </AppBar>
  );
};

export default Navbar;
