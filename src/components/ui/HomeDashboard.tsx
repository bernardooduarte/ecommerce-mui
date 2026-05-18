import { Box, Typography } from '@mui/material';
import { kpis, orders } from '@/data/mockData';
import KpiCard from './KpiCard';
import OrdersTable from './OrdersTable';

export default function HomeDashboard() {
  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Dashboard
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: {
            xs: '1fr',
            sm: 'repeat(2, minmax(0, 1fr))',
            lg: 'repeat(5, minmax(0, 1fr))',
          },
        }}
      >
        {kpis.map((kpi) => {
          const Icon = kpi.icon;

          return (
            <KpiCard
              key={kpi.title}
              title={kpi.title}
              value={kpi.value}
              description={kpi.description}
              icon={<Icon fontSize="small" />}
            />
          );
        })}
      </Box>

      <OrdersTable orders={orders} />
    </Box>
  );
}
