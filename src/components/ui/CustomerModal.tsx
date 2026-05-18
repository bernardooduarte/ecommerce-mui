'use client';

import EmailIcon from '@mui/icons-material/Email';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import SupportAgentIcon from '@mui/icons-material/SupportAgent';
import {
  Box,
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  Stack,
  Typography,
} from '@mui/material';
import type { Customer } from '@/data/mockData';

export type CustomerModalProps = {
  customer: Customer | null;
  open: boolean;
  onClose: () => void;
};

export default function CustomerModal({ customer, open, onClose }: CustomerModalProps) {
  return (
    <Dialog open={open} onClose={onClose} fullWidth maxWidth="sm">
      <DialogTitle>Ações do cliente</DialogTitle>
      <DialogContent>
        {customer && (
          <Stack spacing={2}>
            <Typography color="text.secondary">
              Escolha uma ação rápida para {customer.name}.
            </Typography>

            <Box sx={{ display: 'grid', gap: 1.5 }}>
              <Button startIcon={<EmailIcon />} variant="outlined" fullWidth>
                Enviar e-mail
              </Button>
              <Button startIcon={<LocalOfferIcon />} variant="outlined" fullWidth>
                Aplicar cupom
              </Button>
              <Button startIcon={<SupportAgentIcon />} variant="outlined" fullWidth>
                Abrir atendimento
              </Button>
            </Box>
          </Stack>
        )}
      </DialogContent>
      <DialogActions>
        <Button onClick={onClose}>Fechar</Button>
      </DialogActions>
    </Dialog>
  );
}
