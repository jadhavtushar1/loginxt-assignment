import React from 'react';
import { Grid, Card, CardContent, Typography } from '@mui/material';

export default function StatsCards({ stats }) {
	if (!stats) return null;

	const items = [
		{ label: 'Total Fleet', value: stats.total },
		{ label: 'Moving', value: stats.moving },
		{ label: 'Idle', value: stats.idle },
		{ label: 'Delivered', value: stats.delivered },
		{ label: 'Avg Speed', value: `${stats.avgSpeed ?? 0} mph` },
		{ label: 'Out Of Route', value: stats.outOfRoute ?? 0 },
	];

	return (
		<Grid container spacing={2} sx={{ mb: 2 }}>
			{items.map((item) => (
				<Grid item xs={12} sm={4} md={2} key={item.label}>
					<Card variant="outlined">
						<CardContent>
							<Typography variant="h6">{item.value}</Typography>
							<Typography color="text.secondary" variant="body2">{item.label}</Typography>
						</CardContent>
					</Card>
				</Grid>
			))}
		</Grid>
	);
}


