import React, { useState } from 'react';
import { Box, Paper, Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Button, TextField, Select, MenuItem, Pagination, Typography, InputAdornment, FormControl, InputLabel } from '@mui/material';
import { Search } from '@mui/icons-material';
import { mockSurveys } from '../assets/mock/mockSurveys';

const SurveyTable = ({ surveys }) => (
  <TableContainer component={Paper} elevation={0} sx={{ border: 'none', borderRadius: 1 }}>
    <Table size="small">
      <TableHead>
        <TableRow sx={{ backgroundColor: '#f8f9fa' }}>
          <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#333', py: 1.5 }}>Survey Name</TableCell>
          <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#333', py: 1.5 }}>Last Edited By</TableCell>
          <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#333', py: 1.5 }}>Call Type Groups</TableCell>
          <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#333', py: 1.5 }}>Last Edited Date</TableCell>
          <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#333', py: 1.5 }}>Status</TableCell>
          <TableCell sx={{ fontSize: '0.75rem', fontWeight: 600, color: '#333', py: 1.5 }}></TableCell>
        </TableRow>
      </TableHead>
      <TableBody>
        {surveys.map((survey, index) => (
          <TableRow 
            key={index} 
            sx={{ 
              '&:hover': { backgroundColor: '#f5f5f5' },
              borderBottom: '1px solid #e0e0e0'
            }}
          >
            <TableCell sx={{ fontSize: '0.8rem', py: 2 }}>{survey.name}</TableCell>
            <TableCell sx={{ fontSize: '0.8rem', py: 2 }}>{survey.editedBy}</TableCell>
            <TableCell sx={{ fontSize: '0.8rem', py: 2, color: survey.groups.length > 0 ? '#333' : '#999' }}>
              {survey.groups.length > 0 ? survey.groups.join(', ') : 'None'}
            </TableCell>
            <TableCell sx={{ fontSize: '0.8rem', py: 2 }}>{survey.date}</TableCell>
            <TableCell sx={{ py: 2 }}>
              <Box 
                sx={{ 
                  display: 'inline-block',
                  px: 1.5,
                  py: 0.5,
                  borderRadius: 1,
                  fontSize: '0.75rem',
                  fontWeight: 500,
                  backgroundColor: survey.status === 'Active' ? '#e8f5e8' : '#fff3cd',
                  color: survey.status === 'Active' ? '#2e7d32' : '#856404',
                }}
              >
                {survey.status}
              </Box>
            </TableCell>
            <TableCell sx={{ py: 2 }}>
              <Box sx={{ display: 'flex', gap: 1 }}>
                <Button 
                  size="small" 
                  sx={{ 
                    fontSize: '0.7rem', 
                    textTransform: 'none',
                    color: '#0072CE',
                    minWidth: 'auto',
                    px: 1
                  }}
                >
                  Edit Call Type Groups
                </Button>
                <Button 
                  size="small" 
                  sx={{ 
                    fontSize: '0.7rem', 
                    textTransform: 'none',
                    color: '#0072CE',
                    minWidth: 'auto',
                    px: 1
                  }}
                >
                  View
                </Button>
                <Button 
                  size="small" 
                  sx={{ 
                    fontSize: '0.7rem', 
                    textTransform: 'none',
                    color: '#0072CE',
                    minWidth: 'auto',
                    px: 1
                  }}
                >
                  Duplicate
                </Button>
                <Button 
                  size="small" 
                  sx={{ 
                    fontSize: '0.7rem', 
                    textTransform: 'none',
                    color: '#d32f2f',
                    minWidth: 'auto',
                    px: 1
                  }}
                >
                  Delete
                </Button>
              </Box>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  </TableContainer>
);

export function SurveyManagerPage() {
  const [filterType, setFilterType] = useState('All');
  const [searchTerm, setSearchTerm] = useState('');

  const filteredSurveys = mockSurveys.filter(survey =>
    (filterType === 'All' || survey.status === filterType) &&
    survey.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <Box
      sx={{
        flexGrow: 0,
        p: 2,
        bgcolor: '#F4F6FA',
        height: '100vh',
      }}
    >
      {/* White box with rounded corners */}
      <Paper
        elevation={0}
        sx={{
          borderRadius: '20px 20px 0px 0px',
          bgcolor: '#FFFFFF',
          p: 2,
          border: 'none',
          boxShadow: 'none',
          height: 'calc(100vh - 56px)',
          display: 'flex',
          flexDirection: 'column',
          overflow: 'hidden',
          m: 2,
        }}
      >
        {/* Title */}
        <Typography
          variant="h6"
          gutterBottom
          sx={{ color: '#17191F' }}
        >
          Survey Manager
        </Typography>

        {/* Filter and Search Controls */}
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            mb: 3,
            flexWrap: 'wrap',
            gap: 2,
          }}
        >
          <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
            <FormControl size="small" sx={{ minWidth: 150 }}>
              <InputLabel sx={{ fontSize: '0.8rem' }}>Filter Survey Type</InputLabel>
              <Select
                value={filterType}
                onChange={(e) => setFilterType(e.target.value)}
                label="Filter Survey Type"
                sx={{ fontSize: '0.8rem' }}
              >
                <MenuItem value="All" sx={{ fontSize: '0.8rem' }}>All</MenuItem>
                <MenuItem value="Active" sx={{ fontSize: '0.8rem' }}>Active</MenuItem>
                <MenuItem value="Inactive" sx={{ fontSize: '0.8rem' }}>Inactive</MenuItem>
              </Select>
            </FormControl>

            <TextField
              size="small"
              placeholder="Search Surveys"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              sx={{ 
                minWidth: 250,
                '& input': { fontSize: '0.8rem' } 
              }}
              InputProps={{
                startAdornment: (
                  <InputAdornment position="start">
                    <Search sx={{ fontSize: '1rem', color: '#666' }} />
                  </InputAdornment>
                ),
              }}
            />
          </Box>

          <Button
            variant="contained"
            sx={{
              backgroundColor: '#0072CE',
              fontSize: '0.8rem',
              textTransform: 'none',
              px: 3,
              py: 1,
              '&:hover': {
                backgroundColor: '#005bb5',
              },
            }}
          >
            + Create Survey
          </Button>
        </Box>

        {/* Scrollable Table Container */}
        <Box 
          sx={{ 
            flexGrow: 1, 
            overflow: 'auto',
            mb: 2,
            maxHeight: 'calc(100vh - 280px)'
          }}
        >
          <SurveyTable surveys={filteredSurveys} />
        </Box>

        {/* Fixed Pagination at Bottom */}
        <Box 
          sx={{ 
            display: 'flex', 
            justifyContent: 'space-between', 
            alignItems: 'center',
            borderTop: '1px solid #e0e0e0',
            pt: 2,
            mt: 'auto',
            backgroundColor: '#FFFFFF',
            position: 'sticky',
            bottom: 0,
          }}
        >
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Typography sx={{ fontSize: '0.8rem', color: '#666' }}>20</Typography>
          </Box>
          <Pagination 
            count={5} 
            page={1}
            color="primary" 
            size="small"
            sx={{
              '& .MuiPaginationItem-root': {
                fontSize: '0.8rem',
                minWidth: '32px',
                height: '32px',
              },
            }}
          />
        </Box>
      </Paper>
    </Box>
  );
}