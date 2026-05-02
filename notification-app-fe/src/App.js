import React, { useState, useEffect } from 'react';
import { 
  Container, Typography, Box, Card, CardContent, Grid, 
  Chip, List, Button, createTheme, ThemeProvider, CssBaseline 
} from '@mui/material';
import { Log } from './logger';

const blackAndWhiteTheme = createTheme({
  palette: {
    mode: 'light',
    background: {
      default: '#000000',
      paper: '#000000',
    },
    text: {
      primary: '#ffffff',
      secondary: '#a0a0a0',
    },
    primary: {
      main: '#ffffff',
    },
    divider: '#333333',
  },
  typography: {
    fontFamily: '"Courier New", Courier, monospace',
  },
});

const App = () => {
  const [notifications, setNotifications] = useState([
    { id: 1, title: 'Placement Drive Update', message: 'First round results have been released', type: 'Placement' },
    { id: 2, title: 'Maintenance Notice', message: 'Server downtime scheduled for midnight', type: 'System' }
  ]);
  const [viewedIds, setViewedIds] = useState(new Set());
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    const fetchNotifications = async () => {
      try {
        const response = await fetch('http://34.201.222.201/service/notifications');
        const data = await response.json();
        setNotifications(data);
        setLoading(false);
        Log('frontend', 'info', 'component', 'Successfully fetched notifications from API');
      } catch (error) {
        setLoading(false);
        Log('frontend', 'error', 'api', 'Failed fetching notifications from API');
      }
    };
    fetchNotifications();
  }, []);

  const handleMarkAsRead = (id) => {
    setViewedIds(prev => {
      const newSet = new Set(prev);
      newSet.add(id);
      return newSet;
    });
    Log('frontend', 'info', 'state', `Marked notification ${id} as read`);
  };

  const unreadNotifications = notifications.filter(n => !viewedIds.has(n.id));
  const readNotifications = notifications.filter(n => viewedIds.has(n.id));

  return (
    <ThemeProvider theme={blackAndWhiteTheme}>
      <CssBaseline />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" gutterBottom sx={{ borderBottom: '1px solid #333', pb: 2, color: '#fff' }}>
          Campus Notifications Platform
        </Typography>

        <Grid container spacing={4} sx={{ mt: 2 }}>
          {/* Priority / Unread Section */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom sx={{ color: '#fff' }}>
              Priority & Unread Updates
            </Typography>
            <List>
              {unreadNotifications.length > 0 ? (
                unreadNotifications.map((notif) => (
                  <Card key={notif.id} sx={{ mb: 2, bgcolor: '#000', border: '1px solid #fff', borderRadius: 0 }}>
                    <CardContent>
                      <Box display="flex" justifyContent="space-between" alignItems="center">
                        <Typography variant="h6" sx={{ color: '#fff' }}>{notif.title}</Typography>
                        <Chip 
                          label={notif.type || 'General'} 
                          size="small" 
                          sx={{ color: '#000', bgcolor: '#fff', fontWeight: 'bold', borderRadius: 0 }} 
                        />
                      </Box>
                      <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
                        {notif.message}
                      </Typography>
                      <Button 
                        variant="outlined" 
                        size="small" 
                        sx={{ 
                          mt: 2, 
                          color: '#fff', 
                          borderColor: '#fff', 
                          borderRadius: 0,
                          '&:hover': { borderColor: '#a0a0a0', bgcolor: '#111' } 
                        }} 
                        onClick={() => handleMarkAsRead(notif.id)}
                      >
                        Mark as Read
                      </Button>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Typography variant="body2" sx={{ color: '#a0a0a0' }}>No unread notifications.</Typography>
              )}
            </List>
          </Grid>

          {/* Viewed Notifications Section */}
          <Grid item xs={12} md={6}>
            <Typography variant="h6" gutterBottom sx={{ color: '#a0a0a0' }}>
              Already Viewed
            </Typography>
            <List>
              {readNotifications.length > 0 ? (
                readNotifications.map((notif) => (
                  <Card key={notif.id} sx={{ mb: 2, bgcolor: '#050505', border: '1px solid #333', borderRadius: 0 }}>
                    <CardContent>
                      <Typography variant="h6" sx={{ color: '#a0a0a0' }}>{notif.title}</Typography>
                      <Typography variant="body2" sx={{ color: '#666', mt: 1 }}>
                        {notif.message}
                      </Typography>
                    </CardContent>
                  </Card>
                ))
              ) : (
                <Typography variant="body2" sx={{ color: '#a0a0a0' }}>No viewed notifications.</Typography>
              )}
            </List>
          </Grid>
        </Grid>
      </Container>
    </ThemeProvider>
  );
};

export default App;