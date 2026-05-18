'use client';

import { useState } from 'react';
import { Box, Stack, Typography } from '@mui/material';
import type { Customer } from '@/data/mockData';
import { customers } from '@/data/mockData';
import CustomerAccordion from './CustomerAccordion';
import CustomerCard from './CustomerCard';
import CustomerDrawer from './CustomerDrawer';
import CustomerModal from './CustomerModal';

export default function CustomersPage() {
  const [drawerCustomer, setDrawerCustomer] = useState<Customer | null>(null);
  const [modalCustomer, setModalCustomer] = useState<Customer | null>(null);

  return (
    <Box>
      <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
        Clientes
      </Typography>

      <Box
        sx={{
          display: 'grid',
          gap: 3,
          gridTemplateColumns: { xs: '1fr', md: 'repeat(2, minmax(0, 1fr))' },
          mb: 4,
        }}
      >
        {customers.map((customer) => (
          <CustomerCard
            key={customer.id}
            name={customer.name}
            email={customer.email}
            status={customer.status}
            city={customer.city}
          />
        ))}
      </Box>

      <Typography variant="h6" sx={{ fontWeight: 700, mb: 2 }}>
        Detalhes dos clientes
      </Typography>

      <Stack spacing={2}>
        {customers.map((customer) => (
          <CustomerAccordion
            key={customer.id}
            customer={customer}
            onOpenDrawer={setDrawerCustomer}
            onOpenModal={setModalCustomer}
          />
        ))}
      </Stack>

      <CustomerDrawer
        customer={drawerCustomer}
        open={Boolean(drawerCustomer)}
        onClose={() => setDrawerCustomer(null)}
      />
      <CustomerModal
        customer={modalCustomer}
        open={Boolean(modalCustomer)}
        onClose={() => setModalCustomer(null)}
      />
    </Box>
  );
}
