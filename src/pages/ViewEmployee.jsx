import React, { useEffect, useState } from "react";
import Box from '@mui/material/Box';
import { DataGrid } from '@mui/x-data-grid';
import Typography from "@mui/material/Typography";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";


export default function ViewEmployee() {
const [rows, setRows] = useState([]);
const navigate = useNavigate();

const fetchEmployees = async () => {
  const res = await axios.get("http://localhost:5000/employees");

  const data = res.data.map(emp => ({
    id: emp._id,
    name: emp.name,
    role: emp.role,
    email: emp.email
  }));

  setRows(data);
};
 const handleDelete = async (id) => {
  await axios.delete(`http://localhost:5000/employees/${id}`);
  alert("Employee Delete!");
  fetchEmployees();
};
 useEffect(() => {
    fetchEmployees();
 }, []);

 const columns = [
 
  {
    field: 'name',
    headerName: 'Name',
    width: 150,
    
    editable: true,
    flex:1
  },
  {
    field: 'role',
    headerName: 'Role',
    width: 150,
    editable: true,
    flex:1
  },
   {
    field: 'email',
    headerName: 'Email',
    width: 150,
    editable: true,
    flex:1
  },
   {
    field: "actions",
    headerName: "Actions",
    width: 150,
    flex:1,
    renderCell: (params) => (
      <button
        style={{ color: "red" }}
        onClick={() => handleDelete(params.row.id)}
      >
        Delete
      </button>
    )
  }
 ];


  return (
    <Box sx={{ height: 400, width: '100%', textAlign: 'center' , gap: 2}}>
        <Typography variant="h5" fontWeight="bold"  sx={{ mb: 2 }}>
            Register Employee
        </Typography>
         <Stack direction="row" justifyContent="flex-end" sx={{ mb: 2 }}>
    <Button
      variant="contained"
      color="success"
      onClick={() => navigate("/addEmployee")}
    >
      Add Employee
    </Button>
  </Stack>
      <DataGrid
        rows={rows}
        columns={columns}
        autoHeight
        initialState={{
          pagination: {
            paginationModel: {
              pageSize: 5,
            },
          },
        }}
        pageSizeOptions={[5]}
       
        disableRowSelectionOnClick
      />
    </Box>
  );
}
