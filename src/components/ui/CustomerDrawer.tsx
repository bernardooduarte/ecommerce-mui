'use client';

import CloseIcon from '@mui/icons-material/Close';
import {
  Box,
  Chip,
  Divider,
  Drawer,
  IconButton,
  Stack,
  Typography,
} from '@mui/material';
import type { Customer } from '@/data/mockData';

export type CustomerDrawerProps = {
  customer: Customer | null;
  open: boolean;
  onClose: () => void;
};

export default function CustomerDrawer({ customer, open, onClose }: CustomerDrawerProps) {
  return (
    <Drawer anchor="right" open={open} onClose={onClose}>
      <Box sx={{ p: 3, width: { xs: 320, sm: 420 } }} role="presentation">
        <Box
          sx={{
            alignItems: 'center',
            display: 'flex',
            justifyContent: 'space-between',
            mb: 2,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Informações do cliente
          </Typography>
          <IconButton aria-label="Fechar informações" onClick={onClose}>
            <CloseIcon />
          </IconButton>
        </Box>

        {customer && (
          <Stack spacing={2}>
            <Box>
              <Typography variant="h5" sx={{ fontWeight: 700 }}>
                {customer.name}
              </Typography>
              <Typography color="text.secondary">{customer.email}</Typography>
            </Box>

            <Chip label={customer.status} color={customer.status === 'Inativo' ? 'default' : 'primary'} />
            <Divider />

            <Typography>Telefone: {customer.phone}</Typography>
            <Typography>Cidade: {customer.city}</Typography>
            <Typography>Último pedido: {customer.lastOrder}</Typography>
            <Typography>Pedidos realizados: {customer.orders}</Typography>
            <Typography>Total gasto: {customer.totalSpent}</Typography>

            <Divider />

            <Box>
              <Typography variant="subtitle2" sx={{ fontWeight: 700 }}>
                Observações
              </Typography>
              <Typography color="text.secondary">{customer.notes}</Typography>
            </Box>
          </Stack>
        )}
      </Box>
    </Drawer>
  );
}
