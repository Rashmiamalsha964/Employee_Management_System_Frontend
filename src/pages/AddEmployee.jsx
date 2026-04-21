import React, {useState} from 'react'
import Box from '@mui/material/Box';
import TextField from '@mui/material/TextField';
import Stack from '@mui/material/Stack';
import Button from '@mui/material/Button';
import Typography from "@mui/material/Typography";
import axios from 'axios';
import { useNavigate } from "react-router-dom";

export default function AddEmployee() {
  const navigate= useNavigate();
  const[employee, setEmployee]= useState({
    name: '',
    role: '',
    email: ''
  });

  const handleChange= (e) => {
    setEmployee({
      ...employee,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async () => {
    try{
      await axios.post('http://localhost:5000/employees', employee);
      alert("Employee Added!");
      setEmployee({name: '', role: '', email: ''});
      navigate("/");
    } catch(error){
      console.error(error);
    }
    
  };

  return (
    <Box sx={{ width: 500, maxWidth: '100%', gap: 2 , display:"flex" , flexDirection: 'column', textAlign: 'center'}}>
       <Typography variant="h5" fontWeight="bold" >
        Register Employee
      </Typography>
      
      <TextField 
        fullWidth 
        label="Name" 
        name="name"
        value={employee.name}
        onChange={handleChange}
      />
      <TextField 
        fullWidth 
        label="Role" 
        name="role"
        value={employee.role}
        onChange={handleChange}
       />
      <TextField 
        fullWidth 
        label="Email" 
        name="email" 
        value={employee.email}
        onChange={handleChange}
      />

      <Stack direction="row" spacing={2}>
     
      <Button variant="contained" color="success"  onClick={handleSubmit}>
        Submit
      </Button>
      
    </Stack>
    
    </Box>
    
     
    
  );
}
