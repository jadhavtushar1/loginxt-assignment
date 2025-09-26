import React, { useEffect, useState } from 'react';
import { Dialog, DialogTitle, DialogContent, Grid, Card, CardContent, Typography, IconButton, Chip, Box, LinearProgress } from '@mui/material';
import CloseIcon from '@mui/icons-material/Close';
import LocalShippingIcon from '@mui/icons-material/LocalShipping';
import PersonIcon from '@mui/icons-material/Person';
import PhoneIcon from '@mui/icons-material/Phone';
import NearMeIcon from '@mui/icons-material/NearMe';
import PlaceIcon from '@mui/icons-material/Place';
import BatteryChargingFullIcon from '@mui/icons-material/BatteryChargingFull';
import LocalGasStationIcon from '@mui/icons-material/LocalGasStation';
import AccessTimeIcon from '@mui/icons-material/AccessTime';
import SpeedIcon from '@mui/icons-material/Speed';
import VerifiedIcon from '@mui/icons-material/Verified';
import { Api } from '../services/api';
const gridItemSx = {
    width: '49%',
    borderLeft: '5px solid #4848ff',
    borderRadius: '10px',
  };

export default function VehicleDetailModal({ open, vehicleId, onClose }) {
	const [detail, setDetail] = useState(null);
	const [loading, setLoading] = useState(false);

	useEffect(() => {
		if (!open || !vehicleId) return;
		setLoading(true);
		Api.getVehicleById(vehicleId)
			.then(setDetail)
			.finally(() => setLoading(false));
	}, [open, vehicleId]);

	function SectionCard({ title, icon, children }) {
		return (
			<Card variant="outlined" sx={{ height: '100%', borderRadius: 2 }}>
				<CardContent sx={{ p: 2 }}>
					<Box display="flex" alignItems="center" gap={1} sx={{ color: 'text.secondary', mb: 1 }}>
						{icon}
						<Typography variant="caption" sx={{ fontWeight: 700, letterSpacing: 0.3 }}>{title}</Typography>
					</Box>
					{children}
				</CardContent>
			</Card>
		);
	}

	return (
		<Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: 3 } }}>
			<DialogTitle sx={{ pr: 6 }}>
				<Box display="flex" alignItems="center" gap={1}>
					<LocalShippingIcon color="action" />
					<Typography variant="h6" fontWeight={800}>{detail ? detail.code || detail.id : 'Vehicle'}</Typography>
				</Box>
				<Box display="flex" alignItems="center" gap={1} sx={{ mt: 0.5 }}>
					<PersonIcon fontSize="small" color="action" />
					<Typography variant="body2" color="text.secondary">{detail?.driver || '-'} • {detail?.statusLabel}</Typography>
					{detail?.statusKey === 'delivered' && <VerifiedIcon sx={{ color: 'success.main' }} fontSize="small" />}
				</Box>
				<IconButton onClick={onClose} sx={{ position: 'absolute', right: 8, top: 8 }}>
					<CloseIcon />
				</IconButton>
			</DialogTitle>
			<DialogContent dividers>
				{loading && <Typography>Loading...</Typography>}
				{!loading && detail && (
					<Grid container spacing={2}>
						<Grid item xs={12} md={6} sx={gridItemSx}>
							<SectionCard title="STATUS" icon={<NearMeIcon fontSize="small" color="action" />}>
								<Chip size="small" label={detail.statusLabel} sx={{ backgroundColor: detail.statusKey === 'delivered' ? '#e8f5e9' : '#e0f2ff', color: detail.statusKey === 'delivered' ? '#2e7d32' : '#1976d2', fontWeight: 700 }} />
							</SectionCard>
						</Grid>
						<Grid item xs={12} md={6} sx={gridItemSx}>
							<SectionCard title="CURRENT SPEED" icon={<SpeedIcon fontSize="small" color="action" />}>
								<Typography variant="h6" fontWeight={800}>{detail.speed ?? 0} mph</Typography>
							</SectionCard>
						</Grid>

						<Grid item xs={12} md={6} sx={gridItemSx}>
							<SectionCard title="DRIVER" icon={<PersonIcon fontSize="small" color="action" />}>
								<Typography variant="subtitle1" fontWeight={700}>{detail.driver || '-'}</Typography>
							</SectionCard>
						</Grid>
						<Grid item xs={12} md={6} sx={gridItemSx}>
							<SectionCard title="PHONE" icon={<PhoneIcon fontSize="small" color="action" />}>
								<Typography variant="subtitle1" fontWeight={700}>{detail.contact || '-'}</Typography>
							</SectionCard>
						</Grid>

						<Grid item xs={12} md={6} sx={gridItemSx}>
							<SectionCard title="DESTINATION" icon={<NearMeIcon fontSize="small" color="action" />}>
								<Typography variant="subtitle1" fontWeight={700}>{detail.destination || '-'}</Typography>
							</SectionCard>
						</Grid>
						<Grid item xs={12} md={6} sx={gridItemSx}>
							<SectionCard title="LOCATION" icon={<PlaceIcon fontSize="small" color="action" />}>
								<Box sx={{ backgroundColor: '#f3f6f9', borderRadius: 1, p: 1 }}>
									<Typography variant="body2">{detail.location ? `${detail.location.lat}, ${detail.location.lng}` : '-'}</Typography>
								</Box>
							</SectionCard>
						</Grid>

						<Grid item xs={12} md={6} sx={gridItemSx}>
							<SectionCard title="BATTERY LEVEL" icon={<BatteryChargingFullIcon fontSize="small" color="action" />}>
								<Typography variant="subtitle1" fontWeight={700}>{detail.batteryLevel ?? 0}%</Typography>
								<LinearProgress variant="determinate" value={detail.batteryLevel ?? 0} sx={{ height: 6, borderRadius: 1, mt: 0.5 }} />
							</SectionCard>
						</Grid>
						<Grid item xs={12} md={6} sx={gridItemSx}>
							<SectionCard title="FUEL LEVEL" icon={<LocalGasStationIcon fontSize="small" color="action" />}>
								<Typography variant="subtitle1" fontWeight={700}>{detail.fuelLevel ?? 0}%</Typography>
								<LinearProgress variant="determinate" value={detail.fuelLevel ?? 0} color="warning" sx={{ height: 6, borderRadius: 1, mt: 0.5 }} />
							</SectionCard>
						</Grid>

						<Grid item xs={12} md={6} sx={gridItemSx}>
							<SectionCard title="LAST UPDATED" icon={<AccessTimeIcon fontSize="small" color="action" />}>
								<Typography variant="subtitle1" fontWeight={700}>{detail.lastUpdate ? new Date(detail.lastUpdate).toLocaleString() : '-'}</Typography>
							</SectionCard>
						</Grid>
					</Grid>
				)}
			</DialogContent>
		</Dialog>
	);
}


