import React, { useEffect, useState } from 'react';
import { Box, Typography, Chip, Divider, Card, CardContent } from '@mui/material';
import WifiIcon from '@mui/icons-material/Wifi';
import PeopleIcon from '@mui/icons-material/People';
import TrendingUpIcon from '@mui/icons-material/TrendingUp';
import TimelineIcon from '@mui/icons-material/Timeline';
import AccessAlarmsIcon from '@mui/icons-material/AccessAlarms';
import StatusFilters from './StatusFilters';

function formatRelative(now, date) {
	if (!date) return '-';
	const diff = Math.max(0, Math.floor((now - date) / 1000));
	if (diff < 60) return `${diff}s ago`;
	const m = Math.floor(diff / 60);
	return `${m}m ago`;
}

export default function Sidebar({ counts, active, onChange, stats, lastUpdatedAt, nextUpdateAt }) {
	const [now, setNow] = useState(new Date());

	useEffect(() => {
		const id = setInterval(() => setNow(new Date()), 1000);
		return () => clearInterval(id);
	}, []);

	return (
		<Box sx={{ p: 2 }}>
			<Chip
				label="Live Updates Active"
				color="success"
				variant="outlined"
				sx={{ mb: 2, width: '100%', justifyContent: 'center', textAlign: 'center', borderRadius: '10px', '& .MuiChip-label': { width: 'auto' } }}
				icon={<WifiIcon sx={{ color: '#2e7d32' }} />}
			/>
			<Box display="flex" alignItems="center" gap={1} sx={{ mb: 1 }}>
				<TimelineIcon fontSize="small" color="action" />
				<Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Filter by Status</Typography>
			</Box>
			<StatusFilters counts={counts} active={active} onChange={onChange} />
			<Divider sx={{ my: 2 }} />
			<Box display="flex" alignItems="center" gap={1} sx={{ mb: 1 }}>
				<AccessAlarmsIcon fontSize="small" color="action" />
				<Typography variant="subtitle1" sx={{ fontWeight: 600 }}>Fleet Statistics</Typography>
			</Box>
			<Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
				{[
					{ label: 'TOTAL FLEET', value: stats?.total ?? '-', Icon: PeopleIcon },
					{ label: 'AVG SPEED', value: stats?.avgSpeed ?? '-', Icon: TrendingUpIcon },
					{ label: 'MOVING', value: stats?.moving ?? '-', Icon: TimelineIcon },
					{ label: 'LAST UPDATE', value: lastUpdatedAt ? new Date(lastUpdatedAt).toLocaleTimeString().slice(0,5) : '-', Icon: AccessAlarmsIcon },
				].map((item) => (
					<Card key={item.label}
						variant="outlined"
						sx={{ width: '100%', height: 92, display: 'flex', alignItems: 'center', justifyContent: 'center', textAlign: 'center' }}>
						<CardContent sx={{ p: 1 }}>
							<Typography variant="h6" sx={{ fontWeight: 700 }}>{item.value}</Typography>
							<Box display="flex" alignItems="center" justifyContent="center" gap={0.5}>
								{item.Icon ? <item.Icon fontSize="small" color="action" /> : null}
								<Typography variant="caption" color="text.secondary">{item.label}</Typography>
							</Box>
						</CardContent>
					</Card>
				))}
			</Box>
			<Box sx={{ mt: 2 }}>
				<Chip
					variant="outlined"
					sx={{ width: '100%', justifyContent: 'flex-start' }}
					label={
						<Box display="flex" alignItems="center" gap={1}>
							<AccessAlarmsIcon fontSize="small" color="action" />
							<span>Updated {formatRelative(now, lastUpdatedAt)} • Next update in ~{nextUpdateAt ? Math.max(1, Math.round((nextUpdateAt - now) / 60000)) : 3} minutes</span>
						</Box>
					}
				/>
			</Box>
		</Box>
	);
}


