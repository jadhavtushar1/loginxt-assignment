import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import { Container, Typography, Box, Grid, Paper, Stack } from '@mui/material';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import VehiclesTable from './components/VehiclesTable';
import VehicleDetailModal from './components/VehicleDetailModal';
import { Api } from './services/api';
import { createFleetWebSocket } from './services/socket';
import Sidebar from './components/Sidebar';

function App() {
  const [vehicles, setVehicles] = useState([]);
  const [stats, setStats] = useState(null);
  const [activeFilter, setActiveFilter] = useState('ALL');
  const [selected, setSelected] = useState(null);
  const [lastUpdatedAt, setLastUpdatedAt] = useState(null);
  const [nextUpdateAt, setNextUpdateAt] = useState(null);

  useEffect(() => {
    Api.getVehicles().then((v) => { setVehicles(v); setLastUpdatedAt(new Date()); setNextUpdateAt(new Date(Date.now() + 3 * 60 * 1000)); });
    Api.getStatistics().then(setStats);
    const ws = createFleetWebSocket((payload) => {
      const updated = payload?.data ?? payload;
      // Merge updates if any recognizable vehicle payload is present
      if (updated) {
        setVehicles((prev) => {
          const map = new Map(prev.map((v) => [v.id, v]));
          if (Array.isArray(updated)) {
            updated.forEach((u) => u?.id && map.set(u.id, { ...map.get(u.id), ...u }));
          } else if (updated.id) {
            map.set(updated.id, { ...map.get(updated.id), ...updated });
          }
          return Array.from(map.values());
        });
      }
      // Always refresh timers on any websocket message
      setLastUpdatedAt(new Date());
      setNextUpdateAt(new Date(Date.now() + 3 * 60 * 1000));
      Api.getStatistics().then(setStats).catch(() => {});
    });
    return () => ws.close();
  }, []);

  useEffect(() => {
    if (activeFilter === 'ALL') {
      Api.getVehicles().then((v) => { setVehicles(v); setLastUpdatedAt(new Date()); setNextUpdateAt(new Date(Date.now() + 3 * 60 * 1000)); });
    } else {
      Api.getVehiclesByStatus(activeFilter).then((v) => { setVehicles(v); setLastUpdatedAt(new Date()); setNextUpdateAt(new Date(Date.now() + 3 * 60 * 1000)); });
    }
  }, [activeFilter]);

  const counts = useMemo(() => {
    const c = { ALL: vehicles.length, en_route: 0, idle: 0, delivered: 0 };
    vehicles.forEach((v) => {
      if (c[v.statusKey] !== undefined) c[v.statusKey] += 1;
    });
    return c;
  }, [vehicles]);

  return (
    <Container maxWidth="xl" sx={{ py: 3 }}>
      <Box sx={{ mb: 2 }}>
        <Stack direction="row" spacing={1} alignItems="center">
          <LocalShippingIcon color="success" />
          <Typography variant="h5" fontWeight={700}>Fleet Tracking Dashboard</Typography>
        </Stack>
        <Typography variant="body2" color="text.secondary">Real-time vehicle monitoring • LogiNext Case Study</Typography>
      </Box>
      <Grid container  wrap="nowrap">
        <Grid item xs="auto" md="auto" lg="auto">
          <Paper variant="outlined" sx={{ width: 'auto', maxWidth: '100%', overflow: 'hidden' }}>
            <Sidebar counts={counts} active={activeFilter} onChange={setActiveFilter} stats={stats} lastUpdatedAt={lastUpdatedAt} nextUpdateAt={nextUpdateAt} />
          </Paper>
        </Grid>
        <Grid item xs sx={{ flex: 1, minWidth: 0 }}>
          <Paper variant="outlined" sx={{ p: 2 }}>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Typography variant="h6" fontWeight={600}>Vehicles ({vehicles.length})</Typography>
              <Typography variant="caption" sx={{ color: 'success.main', border: '1px solid', borderColor: 'success.main', borderRadius: '10px', px: 1, py: 0.2 }}>Live</Typography>
            </Box>
          </Paper>
          <VehiclesTable vehicles={vehicles} onSelect={(v) => setSelected(v)} />
        </Grid>
      </Grid>
      <VehicleDetailModal open={!!selected} vehicleId={selected?.id} onClose={() => setSelected(null)} />
    </Container>
  );
}

export default App;
