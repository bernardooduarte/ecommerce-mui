import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import InfoOutlinedIcon from '@mui/icons-material/InfoOutlined';
import MoreHorizIcon from '@mui/icons-material/MoreHoriz';
import {
  Accordion,
  AccordionDetails,
  AccordionSummary,
  Box,
  Button,
  Chip,
  Typography,
} from '@mui/material';
import type { Customer } from '@/data/mockData';

export type CustomerAccordionProps = {
  customer: Customer;
  onOpenDrawer?: (customer: Customer) => void;
  onOpenModal?: (customer: Customer) => void;
};

export default function CustomerAccordion({
  customer,
  onOpenDrawer,
  onOpenModal,
}: CustomerAccordionProps) {
  return (
    <Accordion sx={{ borderRadius: 2, boxShadow: 1, '&:before': { display: 'none' } }}>
      <AccordionSummary expandIcon={<ExpandMoreIcon />}>
        <Box
          sx={{
            alignItems: 'center',
            display: 'flex',
            gap: 1.5,
            minWidth: 0,
            width: '100%',
          }}
        >
          <Typography sx={{ fontWeight: 700 }} noWrap>
            {customer.name}
          </Typography>
          <Chip label={customer.segment} size="small" variant="outlined" />
        </Box>
      </AccordionSummary>

      <AccordionDetails>
        <Box
          sx={{
            display: 'grid',
            gap: 2,
            gridTemplateColumns: { xs: '1fr', md: 'repeat(4, minmax(0, 1fr))' },
            mb: 2,
          }}
        >
          <Typography variant="body2">Telefone: {customer.phone}</Typography>
          <Typography variant="body2">Cidade: {customer.city}</Typography>
          <Typography variant="body2">Pedidos: {customer.orders}</Typography>
          <Typography variant="body2">Total gasto: {customer.totalSpent}</Typography>
        </Box>

        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
          <Button
            startIcon={<InfoOutlinedIcon />}
            variant="contained"
            onClick={() => onOpenDrawer?.(customer)}
          >
            Ver informações
          </Button>
          <Button
            startIcon={<MoreHorizIcon />}
            variant="outlined"
            onClick={() => onOpenModal?.(customer)}
          >
            Ações do cliente
          </Button>
        </Box>
      </AccordionDetails>
    </Accordion>
  );
}
