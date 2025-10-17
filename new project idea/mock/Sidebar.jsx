import { Box, Drawer, List, ListItem, ListItemText } from "@mui/material";

export const Sidebar = () => (
  <Drawer
    variant="permanent"
    anchor="left"
    PaperProps={{ sx: { width: 260, border: 'none' } }}
    sx={{ width: 240, flexShrink: 0 }}
  >
    <Box
      sx={{
        backgroundColor: '#F4F6FA',
        height: '100%',
        overflow: 'auto',
        pt: 1,
        px: 2,
      }}
    >
      <List>
        {['Prompt Manager', 'Survey Manager', 'Call Type Manager', 'Group Manager'].map((text) => (
          <ListItem button={true} key={text} selected={text === 'Survey Manager'}>
            <ListItemText primary={text} sx={{ color: '#17191F', '& .MuiListItemText-primary': { fontSize: '0.8rem' } }} />
          </ListItem>
        ))}
      </List>
    </Box>
  </Drawer>
);

