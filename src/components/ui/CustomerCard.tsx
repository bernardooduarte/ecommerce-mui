import { Avatar, Box, Card, CardContent, Chip, Typography } from '@mui/material';
import type { CustomerStatus } from '@/data/mockData';

export type CustomerCardProps = {
  name: string;
  email: string;
  status: CustomerStatus;
  city?: string;
};

const statusColor: Record<CustomerStatus, 'success' | 'default' | 'primary'> = {
  Ativo: 'success',
  Inativo: 'default',
  VIP: 'primary',
};

export default function CustomerCard({ name, email, status, city }: CustomerCardProps) {
  return (
    <Card sx={{ borderRadius: 2, boxShadow: 2, height: '100%' }}>
      <CardContent>
        <Box sx={{ alignItems: 'center', display: 'flex', gap: 2 }}>
          <Avatar sx={{ bgcolor: 'primary.main' }}>{name.charAt(0)}</Avatar>

          <Box sx={{ flex: 1, minWidth: 0 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }} noWrap>
              {name}
            </Typography>

            <Typography variant="body2" color="text.secondary" noWrap>
              {email}
            </Typography>

            {city && (
              <Typography variant="caption" color="text.secondary">
                {city}
              </Typography>
            )}
          </Box>

          <Chip label={status} color={statusColor[status]} size="small" />
        </Box>
      </CardContent>
    </Card>
  );
}
