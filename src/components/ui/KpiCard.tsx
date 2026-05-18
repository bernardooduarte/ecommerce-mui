import { Box, Card, CardContent, Typography } from '@mui/material';
import { ReactNode } from 'react';

export type KpiCardProps = {
  title: string;
  value: string;
  icon?: ReactNode;
  description?: string;
};

export default function KpiCard({
  title,
  value,
  icon,
  description,
}: KpiCardProps) {
  return (
    <Card sx={{ borderRadius: 2, boxShadow: 2, height: '100%' }}>
      <CardContent>
        <Box
          sx={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            gap: 2,
          }}
        >
          <Box>
            <Typography color="text.secondary" variant="body2">
              {title}
            </Typography>

            <Typography variant="h5" sx={{ fontWeight: 700, mt: 0.5 }}>
              {value}
            </Typography>

            {description && (
              <Typography color="text.secondary" variant="caption">
                {description}
              </Typography>
            )}
          </Box>

          {icon && (
            <Box
              sx={{
                alignItems: 'center',
                bgcolor: 'primary.50',
                borderRadius: 2,
                color: 'primary.main',
                display: 'flex',
                height: 44,
                justifyContent: 'center',
                width: 44,
              }}
            >
              {icon}
            </Box>
          )}
        </Box>
      </CardContent>
    </Card>
  );
}
