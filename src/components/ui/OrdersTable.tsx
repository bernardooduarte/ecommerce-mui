'use client';

import { useState } from 'react';
import SearchIcon from '@mui/icons-material/Search';
import {
  Box,
  Card,
  CardContent,
  Chip,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Typography,
} from '@mui/material';
import type { Order, OrderStatus } from '@/data/mockData';
import { orders as defaultOrders } from '@/data/mockData';

type OrdersTableProps = {
  orders?: Order[];
};

const statusColor: Record<OrderStatus, 'success' | 'warning' | 'info' | 'error'> = {
  Pago: 'success',
  Pendente: 'warning',
  Enviado: 'info',
  Cancelado: 'error',
};

export default function OrdersTable({ orders = defaultOrders }: OrdersTableProps) {
  const [search, setSearch] = useState('');

  const filteredOrders = orders.filter((order) => {
    const text = `${order.id} ${order.customer} ${order.product} ${order.status}`;
    return text.toLowerCase().includes(search.trim().toLowerCase());
  });

  return (
    <Card sx={{ mt: 4, borderRadius: 2, boxShadow: 2 }}>
      <CardContent>
        <Box
          sx={{
            alignItems: { xs: 'stretch', sm: 'center' },
            display: 'flex',
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2,
            justifyContent: 'space-between',
            mb: 3,
          }}
        >
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            Pedidos recentes
          </Typography>

          <TextField
            size="small"
            label="Filtrar pedidos"
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            slotProps={{
              input: {
                startAdornment: <SearchIcon color="action" fontSize="small" sx={{ mr: 1 }} />,
              },
            }}
          />
        </Box>

        <TableContainer>
          <Table aria-label="Tabela de pedidos">
            <TableHead>
              <TableRow>
                <TableCell>Pedido</TableCell>
                <TableCell>Cliente</TableCell>
                <TableCell>Produto</TableCell>
                <TableCell>Data</TableCell>
                <TableCell>Total</TableCell>
                <TableCell>Status</TableCell>
              </TableRow>
            </TableHead>

            <TableBody>
              {filteredOrders.map((order) => (
                <TableRow key={order.id} hover>
                  <TableCell>{order.id}</TableCell>
                  <TableCell>{order.customer}</TableCell>
                  <TableCell>{order.product}</TableCell>
                  <TableCell>{order.date}</TableCell>
                  <TableCell>{order.total}</TableCell>
                  <TableCell>
                    <Chip color={statusColor[order.status]} label={order.status} size="small" />
                  </TableCell>
                </TableRow>
              ))}

              {filteredOrders.length === 0 && (
                <TableRow>
                  <TableCell colSpan={6}>
                    <Typography color="text.secondary" align="center" sx={{ py: 3 }}>
                      Nenhum pedido encontrado.
                    </Typography>
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </TableContainer>
      </CardContent>
    </Card>
  );
}
