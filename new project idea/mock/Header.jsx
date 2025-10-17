import { AppBar, Toolbar, Typography, Avatar, Box } from '@mui/material';
import { Home } from '@mui/icons-material';
import KeyboardArrowDownOutlinedIcon from '@mui/icons-material/KeyboardArrowDownOutlined';

export const Header = () => ( 
  <AppBar
    position="fixed"
    elevation={0}
    sx={{
      zIndex: (theme) => theme.zIndex.drawer + 1,
      backgroundColor: '#123C9B',
      height: 56,
      display: 'flex',
      justifyContent: 'center' 
    }}
  > 
    <Toolbar
      sx={{
        minHeight: '0px !important', 
        padding: '0 16px', 
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        height: '100%'
      }}
    > 
      <Box sx={{ display: 'flex', alignItems: 'center' }}> 
        <Home sx={{ color: '#FFFFFF', fontSize: '1.5rem' }} /> 
        <Typography
          variant="body1"
          sx={{ color: '#FFFFFF', ml: 3 }}
          fontSize="1rem"
        >
          Survey Configurator
        </Typography> 
      </Box> 
      <Box sx={{ display: 'flex', alignItems: 'center' }}>
        <Avatar
          sx={{
            width: 30,
            height: 30,
            bgcolor: 'transparent',    
            border: '2px solid #F4F6FA',
            color: '#F4F6FA',          
            fontSize: '0.75rem'        
          }}
        >
          ww
        </Avatar>
        <KeyboardArrowDownOutlinedIcon sx={{ color: '#F4F6FA', fontSize: 20, ml: 0.5 }} />
      </Box>
    </Toolbar> 
  </AppBar> 
);
