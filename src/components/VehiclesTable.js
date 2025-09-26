import React from 'react';
import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
	Paper,
	Chip,
	Link,
} from '@mui/material';

export default function VehiclesTable({ vehicles = [], onSelect }) {
	return (
		<TableContainer component={Paper} variant="outlined" sx={{ maxHeight: '65vh' }}>
			<Table size="small" stickyHeader>
					<TableHead>
					<TableRow>
							<TableCell sx={{ fontWeight: 700 }}>Vehicle</TableCell>
							<TableCell sx={{ fontWeight: 700 }}>Driver</TableCell>
							<TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
							<TableCell sx={{ fontWeight: 700 }}>Speed</TableCell>
							<TableCell sx={{ fontWeight: 700 }}>Destination</TableCell>
							<TableCell sx={{ fontWeight: 700 }}>ETA</TableCell>
							<TableCell sx={{ fontWeight: 700 }}>Last Update</TableCell>
							<TableCell sx={{ fontWeight: 700 }}>Location</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{vehicles.map((v) => (
						<TableRow key={v.id} hover sx={{ cursor: 'pointer' }} onClick={() => onSelect?.(v)}>
							<TableCell>
								<Link href="#" underline="hover" onClick={(e) => { e.preventDefault(); onSelect?.(v); }}>
									{v.code || v.id}
								</Link>
							</TableCell>
							<TableCell>{v.driver || '-'}</TableCell>
						<TableCell>
							{(() => {
								const isDelivered = v.statusKey === 'delivered';
								const chipSx = isDelivered
									? { backgroundColor: '#e8f5e9', color: '#2e7d32', borderColor: '#c8e6c9', fontWeight: 700 }
									: { backgroundColor: '#eee', color: '#424242', fontWeight: 700 };
								return (
									<Chip size="small" label={v.statusLabel} variant="outlined" sx={chipSx} />
								);
							})()}
						</TableCell>
							<TableCell>
								{v.speed != null ? (
									<Chip size="small" label={`${v.speed} mph`} sx={{ backgroundColor: '#eee', fontWeight: 700 }} />
								) : '-'}
							</TableCell>
							<TableCell>{v.destination || '-'}</TableCell>
							<TableCell>{v.eta || '-'}</TableCell>
							<TableCell>{v.lastUpdate || '-'}</TableCell>
							<TableCell>{v.location ? `${v.location.lat}, ${v.location.lng}` : '-'}</TableCell>
						</TableRow>
					))}
				</TableBody>
			</Table>
		</TableContainer>
	);
}


