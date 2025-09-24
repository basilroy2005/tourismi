import { Button, TextField, Typography } from "@mui/material";
import Box from "@mui/material/Box";
import axios from "axios";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Signup = () => {
  var [input, setInput] = useState({});
  var baseurl = import.meta.env.VITE_API_BASE_URL;
  var navigate=useNavigate();
  const inpuHandler = (e) => {
    // console.log(e.target.value);
    setInput({ ...input, [e.target.name]: e.target.value });
    console.log(input);
  };
  const addhandler = () => {
    // Prepare payload with correct backend field names
    const payload = {
      Email: input.ename,
      Password: input.password,
      fname: input.fname
    };
    axios
      .post(`${baseurl}/api`, payload)
      .then((res) => {
        console.log(res);
        alert(res.data.message);
        if (res.status === 200) {
          // Save user data in localStorage
          localStorage.setItem('user', JSON.stringify(res.data.user || payload));
          navigate('/'); // Go to homepage after signup
        }
      })
      .catch((error) => {
        if (error.response && error.response.status === 409) {
          alert('User already exists');
        } else {
          alert('Signup failed. Please try again.');
        }
        console.log(error);
      });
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
      Soul of India
    </Typography>
    <Typography variant="subtitle1" gutterBottom align="center" sx={{ color: '#718096', marginBottom: 3, fontSize: '15px' }}>
      Signup Form
    </Typography>

    <TextField
      fullWidth
      label="Fullname"
      variant="outlined"
      margin="normal"
      name="fname"
      onChange={inpuHandler}
    />

    <TextField
      fullWidth
      label="Email"
      variant="outlined"
      margin="normal"
      name="ename"
      onChange={inpuHandler}
    />

    <TextField
      fullWidth
      label="Password"
      variant="outlined"
      margin="normal"
      name="password"
      onChange={inpuHandler}
      type="password"
    />

    <Button
      onClick={addhandler}
      fullWidth
      variant="contained"
      sx={{
        marginTop: 2,
        backgroundColor: '#1976d2',
        '&:hover': {
          backgroundColor: '#1565c0',
        },
        fontWeight: 600,
        fontFamily: 'italian',
        borderRadius: '10px',
        padding: '12px',
        fontSize: '15px',
        boxShadow: 'none',
        textTransform: 'none',
      }}
    >
      Sign Up
    </Button>

    <Typography variant="body2" align="center" sx={{ color: '#718096', marginTop: 4, fontSize: '14px' }}>
      Already a user?{' '}
      <Link to="/L" style={{ fontFamily: 'italian', color: '#1976d2', textDecoration: 'none', fontWeight: 600 }}>
        Login
      </Link>
    </Typography>
  </Box>
</div>
  );
};

export default Signup;