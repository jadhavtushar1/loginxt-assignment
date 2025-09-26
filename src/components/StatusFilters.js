import React from 'react';
import { Chip, Box } from '@mui/material';

const statuses = [
	{ key: 'ALL', label: 'All' },
	{ key: 'idle', label: 'Idle' },
    { key: 'en_route', label: 'En Route' },
	{ key: 'delivered', label: 'Delivered' },
];

const statusColor = {
    ALL: '#1976d2',
    en_route: '#1976d2',
    idle: '#9e9e9e',
    delivered: '#2e7d32',
};

export default function StatusFilters({ counts = {}, active = 'ALL', onChange }) {
    return (
        <Box sx={{ mb: 2, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: '10px' }}>
            {statuses.map((s) => {
                const count = counts[s.key] !== undefined ? counts[s.key] : '';
                const isActive = active === s.key;
                return (
                    <Chip
                        key={s.key}
                        onClick={() => onChange?.(s.key)}
                        variant="outlined"
                        sx={{
                            borderRadius: 2,
                            width: '100%',
                            justifyContent: 'flex-start',
                            px: 1,
                            py: 1.2,
                            borderColor: isActive ? '#1976d2' : undefined,
                            color: isActive ? '#1976d2' : 'inherit',
                            '& .MuiSvgIcon-root': { color: isActive ? '#1976d2' : 'inherit' },
                            '& .MuiChip-label': { width: '100%', display: 'flex', alignItems: 'center', gap: 1, fontWeight: s.key === 'ALL' ? 700 : 400 },
                        }}
                        label={
                            <Box display="flex" alignItems="center" justifyContent="space-between" width="100%">
                                <Box display="flex" alignItems="center" gap={1}>
                                    <span style={{
                                        width: 10,
                                        height: 10,
                                        borderRadius: 10,
                                        background: s.key === 'delivered' ? '#2e7d32' : (isActive ? '#1976d2' : statusColor[s.key]),
                                        display: 'inline-block',
                                    }} />
                                    <span>{s.label}</span>
                                </Box>
                                <span style={{ opacity: 0.7 }}>({count})</span>
                            </Box>
                        }
                    />
                );
            })}
        </Box>
    );
}


